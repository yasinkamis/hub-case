import { alpha } from "@mui/material";
import { THEME_COLORS } from "./constants";

const makeShadow = (num) => {
  return num === 0
    ? "none"
    : `0px ${num}px ${2 * num}px 0px rgba(0,0,0,0.08),0px ${
        Math.floor(num / 4) + 1
      }px ${2 * num + 1}px 0px rgba(0,0,0,0.08)`;
};

const boxShadowArray = [];
for (let i = 0; i <= 24; i++) {
  boxShadowArray[i] = makeShadow(i);
}

const rad = "0.75rem";
const rad2 = "0.5rem";

export const createTheme = () => {
  const palette = THEME_COLORS.dark;

  const theme = {
    typography: {
      fontFamily: "Poppins, sans-serif",
      title: {
        fontSize: 24,
      },
    },

    palette: {
      mode: 'dark',
      primary: {
        main: palette.primary,
      },
      secondary: {
        main: palette.secondary,
      },
      info: {
        main: palette.info,
      },
      success: {
        main: palette.success,
      },
      warning: {
        main: palette.warning,
      },
      error: {
        main: palette.error,
      },
      notification: { main: palette.notification },
      background: palette.background,
    },
    shape: {
      borderRadius: 10,
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          "html,body,#root": {
            height: "100%",
            background: palette.background.default,
          },
          "*::-webkit-scrollbar": {
            width: "5px",
            height: "5px",
          },
          "*::-webkit-scrollbar:horizontal": {
            height: "10px",
            width: "10px",
          },
          "*::-webkit-scrollbar-track:horizontal": {
            borderRadius: "0px",
          },
          "*::-webkit-scrollbar-track": {
            borderRadius: "10px",
            backgroundColor: palette.scrollbar.track,
          },
          "*::-webkit-scrollbar-thumb": {
            borderRadius: "10px",
            backgroundColor: palette.primary,
          },
          a: {
            color: palette.info,
            textDecoration: "none",
          },
          ".Mui-tiptap": {
            minHeight: "130px",
          },
          ".MuiTiptap-RichTextContent-root": {
            height: 154,
            overflowY: "auto",
            width: "100%",
          },
          ".Sticky-Content": {
            position: "sticky",
            top: 70,
          },
          ".Mui-Richtext-Viewer": {
            pre: {
              marginTop: "4px",
              marginBottom: "4px",
              padding: "8px",
              borderWidth: "1px",
              borderStyle: "solid",
              borderColor: palette.borders.subtle,
              borderRadius: "10px",
              background: palette.tiptap.background,
              lineHeight: 1.4,
              overflowX: "auto",
              whiteSpace: " pre-wrap !important",
              textAlign: "left",
            },
            p: {
              margin: 0,
            },
            "p code": {
              padding: "2px 3px 1px",
              borderWidth: "1px",
              borderStyle: "solid",
              borderColor: palette.borders.subtle,
              borderRadius: "3px",
              backgroundColor: palette.tiptap.background,
              color: palette.tiptap.color,
            },
            blockquote: {
              paddingLeft: "1rem",
              WebkitMarginStart: "8px",
              marginInlineStart: "8px",
              WebkitMarginEnd: "8px",
              marginInlineEnd: "8px",
              position: "relative",
            },
            "blockquote:before": {
              position: "absolute",
              top: 0,
              bottom: 0,
              left: 0,
              display: "block",
              width: "4px",
              borderRadius: "10px",
              background: palette.tiptap.blockquote,
              content: '""',
            },
            "p a": {
              color: palette.primary,
              wordBreak: "break-word",
            },
          },
          ".mention": {
            color: "blue",
            fontWeight: "bold",
          },
        },
      },
      MuiChip: {
        styleOverrides: {
          root: {
            height: "auto",
          },
          deleteIcon: {
            margin: 0,
          },
        },
      },
      MuiAccordion: {
        styleOverrides: {
          root: {
            padding: 0,
            borderRadius: `${rad} !important`,
            "&::before": {
              display: "none",
            },
            "& .Mui-expanded + .MuiAccordion-root": {
              borderTop: `.0625rem solid ${palette.primary} !important`,
              border: "none !important",
            },
            "& .MuiPaper-root .MuiAccordion-root": {
              borderRadius: `${rad} !important`,
              border: "none !important",
            },
            "& .MuiAccordionSummary-root": {
              backgroundColor: palette.primary,
              border: "none !important",
            },
            "&:not(.Mui-expanded) .MuiAccordionSummary-root": {
              borderRadius: rad2,
              border: "none !important",
            },
            "&.Mui-expanded .MuiAccordionSummary-root": {
              borderTopLeftRadius: rad2,
              borderTopRightRadius: rad2,
              border: "none !important",
            },
            "& .MuiAccordionSummary-expandIconWrapper.Mui-expanded": {
              transform: "rotate(90deg)",
            },
          },
        },
      },
      MuiBackdrop: {
        styleOverrides: {
          root: {
            "&:not(.MuiBackdrop-invisible)": {
              backgroundColor: alpha(palette.background.paper, 0.2),
              backdropFilter: "blur(4px)",
            },
          },
        },
      },
      MuiButton: {
        styleOverrides: {
          root: {
            textTransform: "none",
          },
        },
      },
      MuiContainer: {
        defaultProps: {
          maxWidth: "xl",
        },
      },
      MuiDialog: {
        styleOverrides: {
          paper: {
            boxShadow: makeShadow(10),
          },
        },
      },
      MuiIcon: {
        defaultProps: {
          baseClassName: "material-symbols-rounded",
        },
      },
      MuiPaper: {
        defaultProps: {
          sx: {
            p: 2,
          },
        },
      },
      MuiToggleButton: {
        styleOverrides: {
          root: {
            textTransform: "none",
          },
        },
      },
      MuiTooltip: {},
      MuiTextField: {
        defaultProps: {
          size: "small",
        },
      },
      MuiGrid: {
        styleOverrides: {
          root: {
            "&.MuiGrid-container": {
              width: "100%",
            },
          },
        },
      },
    },
    shadows: boxShadowArray,
  };

  return theme;
};
