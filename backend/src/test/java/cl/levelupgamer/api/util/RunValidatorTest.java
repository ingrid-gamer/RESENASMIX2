package cl.levelupgamer.api.util;

import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

class RunValidatorTest {
    @Test
    void acceptsValidModule11Runs() {
        assertTrue(RunValidator.isValid("123456785"));
        assertTrue(RunValidator.isValid("111111111"));
    }

    @Test
    void rejectsWrongCheckDigitAndFormattedRuns() {
        assertFalse(RunValidator.isValid("123456789"));
        assertFalse(RunValidator.isValid("19.011.022-K"));
    }
}
