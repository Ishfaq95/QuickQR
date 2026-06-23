# Add project specific ProGuard rules here.
# By default, the flags in this file are appended to flags specified
# in /usr/local/Cellar/android-sdk/24.3.3/tools/proguard/proguard-android.txt
# You can edit the include path and order by changing the proguardFiles
# directive in build.gradle.
#
# For more details, see
#   http://developer.android.com/guide/developing/tools/proguard.html

-keep class com.facebook.react.** { *; }
-keep class com.facebook.hermes.** { *; }
-keep class com.facebook.jni.** { *; }
-keep class com.facebook.soloader.** { *; }

-keep class com.quickqr.** { *; }

-keep class org.sqlite.** { *; }
-keep class io.liteglue.** { *; }

-keep class com.google.mlkit.** { *; }
-keep class com.google.android.gms.** { *; }

-keep class com.mrousavy.camera.** { *; }
-keep class com.visioncameracodescanner.** { *; }

-keepattributes *Annotation*
-keepattributes SourceFile,LineNumberTable
-keep public class * extends java.lang.Exception

-dontwarn com.facebook.react.**
-dontwarn org.sqlite.**
-dontwarn com.google.mlkit.**
