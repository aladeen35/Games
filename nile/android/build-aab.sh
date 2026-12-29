#!/usr/bin/env bash
# The Gradle build makes the Play bundle and the test APK together.
exec bash "$(dirname "${BASH_SOURCE[0]}")/build-apk.sh" "$@"
