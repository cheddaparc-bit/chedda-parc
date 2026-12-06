#!/bin/bash
set -e
export DEBIAN_FRONTEND=noninteractive
echo "[1/5] Installing Java JDK..."
apt-get update -qq
apt-get install -y -qq openjdk-17-jdk-headless unzip wget >/dev/null 2>&1
java -version 2>&1 | head -1
echo "[2/5] Downloading Android command-line tools..."
mkdir -p /opt/android-sdk/cmdline-tools
cd /opt/android-sdk/cmdline-tools
wget -q https://dl.google.com/android/repository/commandlinetools-linux-11076708_latest.zip -O ct.zip
unzip -q -o ct.zip
rm -rf latest && mv cmdline-tools latest
export ANDROID_HOME=/opt/android-sdk
export ANDROID_SDK_ROOT=/opt/android-sdk
export PATH=$PATH:$ANDROID_HOME/cmdline-tools/latest/bin:$ANDROID_HOME/platform-tools
echo "[3/5] Accepting licenses..."
yes | sdkmanager --licenses >/dev/null 2>&1 || true
echo "[4/5] Installing SDK packages (platform 34, build-tools)..."
sdkmanager "platform-tools" "platforms;android-34" "build-tools;34.0.0" >/dev/null 2>&1
echo "[5/5] Verifying..."
sdkmanager --list_installed 2>/dev/null | grep -E "platforms;android-34|build-tools;34" || true
echo "ANDROID_SDK_READY"
