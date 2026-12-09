package cl.levelupgamer.api.util;

import java.util.Locale;

public final class RunValidator {
    private RunValidator() { }

    public static boolean isValid(String run) {
        if (run == null) return false;
        String normalized = run.toUpperCase(Locale.ROOT);
        if (!normalized.matches("[0-9]{6,8}[0-9K]")) return false;
        String body = normalized.substring(0, normalized.length() - 1);
        char expected = calculateDigit(body);
        return normalized.charAt(normalized.length() - 1) == expected;
    }

    private static char calculateDigit(String body) {
        int sum = 0;
        int multiplier = 2;
        for (int i = body.length() - 1; i >= 0; i--) {
            sum += Character.digit(body.charAt(i), 10) * multiplier;
            multiplier = multiplier == 7 ? 2 : multiplier + 1;
        }
        int result = 11 - (sum % 11);
        if (result == 11) return '0';
        if (result == 10) return 'K';
        return (char) ('0' + result);
    }
}
