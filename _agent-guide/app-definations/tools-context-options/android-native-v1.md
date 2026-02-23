# Android Native App Development - Tooling Context v1

- **Tech Stack**: 
    - Android SDK (API 31+ / Android 12+)
    - Kotlin (primary language)
    - Gradle (build system)
    - Jetpack Compose (modern UI toolkit) or XML layouts (legacy)
    - JUnit & Espresso (testing)
    - Read additional tools context in `_agent-guide/app-definations/tools-context` folder if exists.

- **Platform Support**:
    - Minimum SDK: API 24 (Android 7.0) - recommended baseline
    - Target SDK: API 34+ (Android 14+)
    - Compile SDK: API 34+
    - Architecture support: arm64-v8a, armeabi-v7a, x86_64

- **Key Dependencies**:
    - `androidx.core:core-ktx` - Kotlin extensions for Android
    - `androidx.lifecycle:lifecycle-*` - Lifecycle-aware components
    - `androidx.compose.*` - Jetpack Compose UI toolkit
    - `androidx.navigation:navigation-compose` - Navigation for Compose
    - `com.google.dagger:hilt-android` - Dependency injection
    - `org.jetbrains.kotlinx:kotlinx-coroutines-android` - Coroutines support
    - `com.squareup.retrofit2:retrofit` - HTTP client
    - `com.squareup.okhttp3:okhttp` - Network layer
    - `io.coil-kt:coil-compose` - Image loading for Compose
    - `androidx.room:room-*` - Local database

- **Development Environment Requirements**:
    - Android Studio Hedgehog (2023.1.1) or newer
    - JDK 17+ (bundled with Android Studio or standalone)
    - Android SDK with required API levels
    - Android Emulator or physical device for testing
    - Gradle 8.0+ (managed via gradle-wrapper)

- **Environment Validation**:
    - Verify Java version: `java --version` should show 17+
    - Verify Gradle: `./gradlew --version`
    - List connected devices: `adb devices`
    - Check SDK location: `echo $ANDROID_HOME` or `echo $ANDROID_SDK_ROOT`
    - Verify emulator: `emulator -list-avds`

- **Version Management**:
    - Version file: `app/build.gradle.kts` (or `app/build.gradle`)
    - Version fields: `versionCode` (integer, increment each release) and `versionName` (semantic string)
    - Read current version: `grep -E "versionName|versionCode" app/build.gradle.kts`
    - Update both `versionCode` and `versionName` using `edit` tool
    - Commit command: `git add app/build.gradle.kts && git commit -m "chore(version): bump version to X.Y.Z" && git push`

- **Build Commands**:
    - **Debug Build**:
        ```bash
        ./gradlew assembleDebug
        # APK at: app/build/outputs/apk/debug/app-debug.apk
        ```
    - **Release Build** (unsigned):
        ```bash
        ./gradlew assembleRelease
        # APK at: app/build/outputs/apk/release/app-release-unsigned.apk
        ```
    - **Signed Release Build**:
        ```bash
        ./gradlew assembleRelease
        # Requires signing config in build.gradle.kts
        ```
    - **Install on Device**:
        ```bash
        ./gradlew installDebug
        # or
        adb install app/build/outputs/apk/debug/app-debug.apk
        ```
    - **Clean Build**:
        ```bash
        ./gradlew clean
        ./gradlew clean assembleDebug
        ```
    - **Build App Bundle** (for Play Store):
        ```bash
        ./gradlew bundleRelease
        # AAB at: app/build/outputs/bundle/release/app-release.aab
        ```

- **Code Quality Standards**:
    - Use Kotlin idioms (null safety, extension functions, data classes)
    - Use `PascalCase` for classes/interfaces, `camelCase` for functions/variables
    - Use `SCREAMING_SNAKE_CASE` for constants
    - Follow MVVM or MVI architecture pattern
    - Use Kotlin coroutines for async operations (avoid callbacks)
    - Use Flow for reactive streams
    - All Kotlin/lint errors must be resolved before commit
    - No hardcoded strings in UI - use `strings.xml`
    - No unused imports or variables

- **Jetpack Compose Patterns**:
    - Use `@Composable` functions for UI components
    - State hoisting: lift state to parent composables
    - Use `remember` and `mutableStateOf` for local state
    - Use `collectAsStateWithLifecycle()` for Flow collection
    - Prefer `LazyColumn`/`LazyRow` over `Column`/`Row` for lists
    - Use `Modifier` parameter as first optional parameter
    - Example structure:
        ```kotlin
        @Composable
        fun MyScreen(
            viewModel: MyViewModel = hiltViewModel(),
            onNavigate: (String) -> Unit
        ) {
            val uiState by viewModel.uiState.collectAsStateWithLifecycle()
            MyScreenContent(uiState = uiState, onAction = viewModel::onAction)
        }
        ```

- **Architecture Components**:
    - **ViewModel**: Business logic and UI state management
    - **Repository**: Data layer abstraction
    - **UseCase/Interactor**: Single-responsibility business logic (optional)
    - **Room Database**: Local persistence with DAOs
    - **DataStore**: Key-value preferences storage (replaces SharedPreferences)
    - **WorkManager**: Background task scheduling
    - **Hilt**: Dependency injection framework

- **Permissions Handling**:
    - Declare permissions in `AndroidManifest.xml`
    - Request runtime permissions for dangerous permissions (API 23+):
        ```kotlin
        val launcher = rememberLauncherForActivityResult(
            ActivityResultContracts.RequestPermission()
        ) { isGranted -> /* handle result */ }
        launcher.launch(Manifest.permission.CAMERA)
        ```
    - Check permission status before using protected features
    - Handle "Don't ask again" state by directing to app settings
    - Common permissions: `CAMERA`, `READ_EXTERNAL_STORAGE`, `ACCESS_FINE_LOCATION`, `RECORD_AUDIO`, `POST_NOTIFICATIONS` (API 33+)

- **Manifest Configuration** (`AndroidManifest.xml`):
    - Package name in module-level `build.gradle.kts`: `namespace = "com.example.app"`
    - Permissions: `<uses-permission android:name="android.permission.INTERNET" />`
    - Features: `<uses-feature android:name="android.hardware.camera" android:required="false" />`
    - Application attributes: `android:theme`, `android:icon`, `android:label`
    - Activity declarations with intent filters

- **Gradle Configuration** (`build.gradle.kts`):
    - Module-level config example:
        ```kotlin
        android {
            namespace = "com.example.app"
            compileSdk = 34
            
            defaultConfig {
                applicationId = "com.example.app"
                minSdk = 24
                targetSdk = 34
                versionCode = 1
                versionName = "1.0.0"
            }
            
            buildFeatures {
                compose = true
            }
            
            composeOptions {
                kotlinCompilerExtensionVersion = "1.5.8"
            }
        }
        ```
    - Use version catalogs (`libs.versions.toml`) for dependency management

- **Testing**:
    - **Unit Tests** (JVM):
        ```bash
        ./gradlew test
        # Tests in: app/src/test/
        ```
    - **Instrumented Tests** (device/emulator):
        ```bash
        ./gradlew connectedAndroidTest
        # Tests in: app/src/androidTest/
        ```
    - **Specific Test Class**:
        ```bash
        ./gradlew testDebugUnitTest --tests "com.example.MyTest"
        ```
    - Use JUnit 4/5 for unit tests
    - Use Espresso for UI tests
    - Use MockK or Mockito for mocking
    - Use Turbine for Flow testing

- **Debugging**:
    - Logcat viewing: `adb logcat -s TAG:V`
    - Clear logcat: `adb logcat -c`
    - Filter by package: `adb logcat --pid=$(adb shell pidof -s com.example.app)`
    - Use `Log.d(TAG, "message")` for debug logging
    - Remove or guard logs in release builds with `BuildConfig.DEBUG`

- **Common Issues & Solutions**:
    - **Gradle sync failed**: Check internet, invalidate caches (`File > Invalidate Caches`)
    - **SDK not found**: Set `ANDROID_HOME` environment variable
    - **Emulator not starting**: Check HAXM/KVM installation, sufficient RAM
    - **APK install failed**: Check device USB debugging, uninstall previous version
    - **Compose preview not rendering**: Rebuild project, check `@Preview` annotation
    - **R class not found**: Clean and rebuild, check for XML errors
    - **Version conflict**: Use `./gradlew dependencies` to find conflicts

- **ProGuard/R8 Configuration** (for release builds):
    - Config file: `app/proguard-rules.pro`
    - Enable in `build.gradle.kts`:
        ```kotlin
        buildTypes {
            release {
                isMinifyEnabled = true
                isShrinkResources = true
                proguardFiles(getDefaultProguardFile("proguard-android-optimize.txt"), "proguard-rules.pro")
            }
        }
        ```
    - Add keep rules for reflection-based libraries (Retrofit, Room)

- **Signing Configuration**:
    - Generate keystore: `keytool -genkey -v -keystore release.keystore -alias alias_name -keyalg RSA -keysize 2048 -validity 10000`
    - Store keystore securely, never commit to version control
    - Configure in `build.gradle.kts`:
        ```kotlin
        signingConfigs {
            create("release") {
                storeFile = file("path/to/keystore")
                storePassword = System.getenv("KEYSTORE_PASSWORD")
                keyAlias = System.getenv("KEY_ALIAS")
                keyPassword = System.getenv("KEY_PASSWORD")
            }
        }
        ```

- **Project Structure**:
    ```
    ├── app/
    │   ├── src/
    │   │   ├── main/
    │   │   │   ├── java/com/example/app/
    │   │   │   │   ├── MainActivity.kt
    │   │   │   │   ├── ui/                    # Compose screens & components
    │   │   │   │   │   ├── screens/
    │   │   │   │   │   ├── components/
    │   │   │   │   │   └── theme/
    │   │   │   │   ├── data/                  # Data layer
    │   │   │   │   │   ├── repository/
    │   │   │   │   │   ├── local/             # Room DB, DataStore
    │   │   │   │   │   └── remote/            # API services
    │   │   │   │   ├── domain/                # Business logic
    │   │   │   │   │   ├── model/
    │   │   │   │   │   └── usecase/
    │   │   │   │   ├── di/                    # Hilt modules
    │   │   │   │   └── util/                  # Utilities
    │   │   │   ├── res/
    │   │   │   │   ├── drawable/
    │   │   │   │   ├── values/                # strings.xml, colors.xml, themes.xml
    │   │   │   │   └── mipmap/                # App icons
    │   │   │   └── AndroidManifest.xml
    │   │   ├── test/                          # Unit tests
    │   │   └── androidTest/                   # Instrumented tests
    │   ├── build.gradle.kts
    │   └── proguard-rules.pro
    ├── gradle/
    │   ├── wrapper/
    │   └── libs.versions.toml                 # Version catalog
    ├── build.gradle.kts                       # Project-level
    ├── settings.gradle.kts
    └── gradle.properties
    ```

- **CI/CD Considerations**:
    - Use `./gradlew assembleDebug` for CI builds
    - Run lint: `./gradlew lint`
    - Run all checks: `./gradlew check`
    - Cache Gradle dependencies for faster builds
    - Use GitHub Actions, Bitrise, or CircleCI for automation
    - Store signing keys securely in CI secrets
