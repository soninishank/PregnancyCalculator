#!/bin/bash

echo "🚀 Starting Android Emulator (Pixel_7)..."

# Start emulator in background
~/Library/Android/sdk/emulator/emulator -avd Pixel_7 > /dev/null 2>&1 &

# Wait for emulator to boot (max 60 seconds)
echo "⏳ Waiting for emulator to boot..."
timeout=60
elapsed=0

while [ $elapsed -lt $timeout ]; do
    # Check if device is fully booted
    if adb shell getprop sys.boot_completed 2>/dev/null | grep -q "1"; then
        echo "✅ Emulator booted successfully!"
        break
    fi
    sleep 2
    elapsed=$((elapsed + 2))
    echo "   Still booting... ($elapsed/$timeout seconds)"
done

if [ $elapsed -ge $timeout ]; then
    echo "⚠️  Emulator took too long to boot, but continuing anyway..."
fi

echo "🌸 Starting Expo..."
npm start
