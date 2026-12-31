const fs = require('node:fs');
const path = require('node:path');
const {
  withAndroidManifest,
  withAppBuildGradle,
  withDangerousMod,
  withMainApplication,
  withProjectBuildGradle,
} = require('@expo/config-plugins');

const MODULE_KT = `package com.serpixes.app

import android.content.res.AssetManager
import com.facebook.react.bridge.Promise
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContextBaseJavaModule
import com.facebook.react.bridge.ReactMethod
import java.io.BufferedReader
import java.io.InputStreamReader
import java.io.OutputStream
import java.net.InetAddress
import java.net.ServerSocket
import java.net.Socket
import java.net.URLDecoder
import java.util.concurrent.Executors

class LocalRunnerServerModule(private val reactContext: ReactApplicationContext) :
  ReactContextBaseJavaModule(reactContext) {

  private var serverSocket: ServerSocket? = null
  private var port: Int = 0
  private val executor = Executors.newCachedThreadPool()
  @Volatile private var running = false

  override fun getName(): String = "LocalRunnerServer"

  @ReactMethod
  fun start(promise: Promise) {
    try {
      synchronized(this) {
        if (running && port > 0) {
          promise.resolve("http://127.0.0.1:$port")
          return
        }
        val socket = ServerSocket(0, 50, InetAddress.getByName("127.0.0.1"))
        serverSocket = socket
        port = socket.localPort
        running = true

        executor.execute {
          while (running) {
            try {
              val client = socket.accept()
              executor.execute { handleClient(client, reactContext.assets) }
            } catch (_: Exception) {
              if (!running) break
            }
          }
        }
        promise.resolve("http://127.0.0.1:$port")
      }
    } catch (e: Exception) {
      promise.reject("LOCAL_SERVER_ERROR", e.message, e)
    }
  }

  @ReactMethod
  fun stop(promise: Promise) {
    try {
      synchronized(this) {
        running = false
        serverSocket?.close()
        serverSocket = null
        port = 0
      }
      promise.resolve(true)
    } catch (e: Exception) {
      promise.reject("LOCAL_SERVER_STOP_ERROR", e.message, e)
    }
  }

  private fun handleClient(client: Socket, assets: AssetManager) {
    client.use { sock ->
      val reader = BufferedReader(InputStreamReader(sock.getInputStream()))
      val requestLine = reader.readLine() ?: return
      val parts = requestLine.split(" ")
      if (parts.size < 2) return
      val method = parts[0].uppercase()
      var rawPath = parts[1].substringBefore("?")
      rawPath = URLDecoder.decode(rawPath, "UTF-8")
      if (rawPath == "/" || rawPath.isEmpty()) {
        rawPath = "/index.html"
      }
      val normalized = rawPath.removePrefix("/").replace("..", "")
      val assetPath = "runner/$normalized"

      // Consumir cabeceras HTTP
      var line = reader.readLine()
      while (!line.isNullOrEmpty()) {
        line = reader.readLine()
      }

      val out = sock.getOutputStream()
      try {
        assets.open(assetPath).use { input ->
          val bytes = input.readBytes()
          val mime = mimeTypeFor(assetPath)
          val headers = buildString {
            append("HTTP/1.1 200 OK\\r\\n")
            append("Content-Type: $mime\\r\\n")
            append("Content-Length: \${bytes.size}\\r\\n")
            append("Access-Control-Allow-Origin: *\\r\\n")
            append("Cache-Control: no-store\\r\\n")
            append("Connection: close\\r\\n\\r\\n")
          }
          out.write(headers.toByteArray(Charsets.UTF_8))
          if (method != "HEAD") {
            out.write(bytes)
          }
          out.flush()
        }
      } catch (_: Exception) {
        writeNotFound(out)
      }
    }
  }

  private fun writeNotFound(out: OutputStream) {
    val body = "Not Found".toByteArray(Charsets.UTF_8)
    val headers = "HTTP/1.1 404 Not Found\\r\\nContent-Length: \${body.size}\\r\\nConnection: close\\r\\n\\r\\n"
    out.write(headers.toByteArray(Charsets.UTF_8))
    out.write(body)
    out.flush()
  }

  private fun mimeTypeFor(path: String): String {
    return when {
      path.endsWith(".html") -> "text/html; charset=utf-8"
      path.endsWith(".js") || path.endsWith(".mjs") -> "application/javascript; charset=utf-8"
      path.endsWith(".css") -> "text/css; charset=utf-8"
      path.endsWith(".wasm") -> "application/wasm"
      path.endsWith(".json") -> "application/json; charset=utf-8"
      path.endsWith(".zip") -> "application/zip"
      path.endsWith(".svg") -> "image/svg+xml"
      path.endsWith(".png") -> "image/png"
      else -> "application/octet-stream"
    }
  }
}
`;

const PACKAGE_KT = `package com.serpixes.app

import com.facebook.react.ReactPackage
import com.facebook.react.bridge.NativeModule
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.uimanager.ViewManager

class LocalRunnerServerPackage : ReactPackage {
  override fun createNativeModules(reactContext: ReactApplicationContext): List<NativeModule> {
    return listOf(LocalRunnerServerModule(reactContext))
  }

  override fun createViewManagers(reactContext: ReactApplicationContext): List<ViewManager<*, *>> {
    return emptyList()
  }
}
`;

const NETWORK_SECURITY_XML = `<?xml version="1.0" encoding="utf-8"?>
<network-security-config>
  <domain-config cleartextTrafficPermitted="true">
    <domain includeSubdomains="false">127.0.0.1</domain>
    <domain includeSubdomains="false">localhost</domain>
  </domain-config>
</network-security-config>
`;

function withLocalRunnerServer(config) {
  config = withProjectBuildGradle(config, (cfg) => {
    let contents = cfg.modResults.contents;
    if (!contents.includes('CMAKE_MAKE_PROGRAM')) {
      contents += `

subprojects { proj ->
  proj.plugins.withId("com.android.library") {
    def vsNinja = file("C:/Program Files (x86)/Microsoft Visual Studio/18/BuildTools/Common7/IDE/CommonExtensions/Microsoft/CMake/Ninja/ninja.exe")
    if (vsNinja.exists()) {
      proj.android {
        defaultConfig {
          externalNativeBuild {
            cmake {
              arguments "-DCMAKE_MAKE_PROGRAM=" + vsNinja.absolutePath.replace('\\\\', '/')
            }
          }
        }
      }
    }
  }
}
`;
    }
    cfg.modResults.contents = contents;
    return cfg;
  });

  config = withAppBuildGradle(config, (cfg) => {
    let contents = cfg.modResults.contents;
    if (!contents.includes('CMAKE_MAKE_PROGRAM')) {
      const ninjaBlock = `        buildConfigField "String", "REACT_NATIVE_RELEASE_LEVEL", "\\"\${findProperty('reactNativeReleaseLevel') ?: 'stable'}\\""
        def vsNinja = file("C:/Program Files (x86)/Microsoft Visual Studio/18/BuildTools/Common7/IDE/CommonExtensions/Microsoft/CMake/Ninja/ninja.exe")
        if (vsNinja.exists()) {
            externalNativeBuild {
                cmake {
                    arguments "-DCMAKE_MAKE_PROGRAM=" + vsNinja.absolutePath.replace('\\\\', '/')
                }
            }
        }`;
      contents = contents.replace(
        '        buildConfigField "String", "REACT_NATIVE_RELEASE_LEVEL", "\\"${findProperty(\'reactNativeReleaseLevel\') ?: \'stable\'}\\""',
        ninjaBlock
      );
    }
    if (!contents.includes('../../../android/keystore.properties')) {
      contents = contents.replace(
        `    signingConfigs {
        debug {
            storeFile file('debug.keystore')
            storePassword 'android'
            keyAlias 'androiddebugkey'
            keyPassword 'android'
        }
    }`,
        `    signingConfigs {
        debug {
            storeFile file('debug.keystore')
            storePassword 'android'
            keyAlias 'androiddebugkey'
            keyPassword 'android'
        }
        release {
            def ksPropsFile = file("../../../android/keystore.properties")
            if (ksPropsFile.exists()) {
                def ksProps = new Properties()
                ksPropsFile.withInputStream { ksProps.load(it) }
                storeFile file("../../../android/" + ksProps['storeFile'])
                storePassword ksProps['storePassword']
                keyAlias ksProps['keyAlias']
                keyPassword ksProps['keyPassword']
            }
        }
    }`
      );
      contents = contents.replace(
        '            signingConfig signingConfigs.debug\n            def enableShrinkResources',
        '            def hasReleaseKs = file("../../../android/keystore.properties").exists()\n            signingConfig hasReleaseKs ? signingConfigs.release : signingConfigs.debug\n            def enableShrinkResources'
      );
    }
    cfg.modResults.contents = contents;
    return cfg;
  });

  config = withAndroidManifest(config, (cfg) => {
    const app = cfg.modResults.manifest.application?.[0];
    if (app) {
      app.$['android:networkSecurityConfig'] = '@xml/network_security_config';
    }
    return cfg;
  });

  config = withMainApplication(config, (cfg) => {
    let contents = cfg.modResults.contents;
    if (!contents.includes('LocalRunnerServerPackage()')) {
      contents = contents.replace(
        'PackageList(this).packages.apply {',
        'PackageList(this).packages.apply {\n              add(LocalRunnerServerPackage())'
      );
    }
    cfg.modResults.contents = contents;
    return cfg;
  });

  config = withDangerousMod(config, [
    'android',
    async (cfg) => {
      const projectRoot = cfg.modRequest.projectRoot;
      const androidRoot = cfg.modRequest.platformProjectRoot;

      // 1. Escribir network_security_config.xml
      const xmlDir = path.join(androidRoot, 'app/src/main/res/xml');
      fs.mkdirSync(xmlDir, { recursive: true });
      fs.writeFileSync(path.join(xmlDir, 'network_security_config.xml'), NETWORK_SECURITY_XML);

      // 2. Escribir modulo nativo LocalRunnerServer
      const ktDir = path.join(androidRoot, 'app/src/main/java/com/serpixes/app');
      fs.mkdirSync(ktDir, { recursive: true });
      fs.writeFileSync(path.join(ktDir, 'LocalRunnerServerModule.kt'), MODULE_KT);
      fs.writeFileSync(path.join(ktDir, 'LocalRunnerServerPackage.kt'), PACKAGE_KT);

      // 3. Copiar runner-dist a android/app/src/main/assets/runner
      const runnerDist = path.join(projectRoot, 'runner-dist');
      const assetsDest = path.join(androidRoot, 'app/src/main/assets/runner');
      if (fs.existsSync(runnerDist)) {
        fs.rmSync(assetsDest, { recursive: true, force: true });
        fs.mkdirSync(assetsDest, { recursive: true });
        fs.cpSync(runnerDist, assetsDest, { recursive: true });
      }

      return cfg;
    },
  ]);

  return config;
}

module.exports = withLocalRunnerServer;
