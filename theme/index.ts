import { createSystem, defaultConfig } from "@chakra-ui/react";
import { colors } from "./colors";

const theme = createSystem(defaultConfig, {
    theme: {
        tokens: {
            colors,
        },
    },
});

export default theme;
