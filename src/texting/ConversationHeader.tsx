import type { Contact } from "../timeline/types";
import type { TextingTheme } from "../themes/types";

type ConversationHeaderProps = {
  contact: Contact;
  theme: TextingTheme;
};

export const ConversationHeader: React.FC<ConversationHeaderProps> = ({
  contact,
  theme,
}) => {
  const initials =
    contact.avatarInitials ??
    contact.name
      .split(" ")
      .map((part) => part[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();

  return (
    <div
      style={{
        ...theme.header,
        height: 172,
        display: "flex",
        alignItems: "flex-end",
        padding: "0 32px 24px",
        flexShrink: 0,
      }}
    >
      <div
        style={{
          ...theme.avatar,
          width: 62,
          height: 62,
          borderRadius: 31,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 28,
          fontWeight: 800,
          marginRight: 18,
        }}
      >
        {initials}
      </div>
      <div style={{ minWidth: 0 }}>
        <div
          style={{
            color: theme.headerText,
            fontSize: 32,
            fontWeight: 760,
            lineHeight: 1.06,
          }}
        >
          {contact.name}
        </div>
        <div
          style={{
            color: theme.headerSubtext,
            fontSize: 20,
            lineHeight: 1.3,
            marginTop: 5,
          }}
        >
          {contact.status ?? "available"}
        </div>
      </div>
    </div>
  );
};
