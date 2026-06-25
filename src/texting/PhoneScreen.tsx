import type { Contact, FrameState } from "../timeline/types";
import type { TextingTheme } from "../themes/types";
import { ConversationHeader } from "./ConversationHeader";
import { MessageComposer } from "./MessageComposer";
import { MessageList } from "./MessageList";

type PhoneScreenProps = {
  contact: Contact;
  state: FrameState;
  showKeyboard: boolean;
  showTimestamps: boolean;
  theme: TextingTheme;
};

export const PhoneScreen: React.FC<PhoneScreenProps> = ({
  contact,
  state,
  showKeyboard,
  showTimestamps,
  theme,
}) => {
  return (
    <div
      style={{
        ...theme.phone,
        width: 664,
        height: 1440,
        borderRadius: 72,
        padding: 18,
      }}
    >
      <div
        style={{
          ...theme.screen,
          width: "100%",
          height: "100%",
          borderRadius: 56,
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          fontFamily:
            'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
        }}
      >
        <ConversationHeader contact={contact} theme={theme} />
        <MessageList
          state={state}
          showTimestamps={showTimestamps}
          theme={theme}
        />
        <MessageComposer
          state={state}
          showKeyboard={showKeyboard}
          theme={theme}
        />
      </div>
    </div>
  );
};
