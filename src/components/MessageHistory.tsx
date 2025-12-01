type MessageProps = {
  id: string;
  from: { name: string };
  type: string;
  time: string;
  text?: string;
};

type MessageHistoryProps = {
  list: MessageProps[];
};

export function MessageHistory({ list }: MessageHistoryProps) {
  if (list.length === 0) return null;

  return (
    <>
      <div className="chat-history">
        {list.map(({ id, from, type, time, text }) => (
          <div
            key={id}
            className={`message-item ${
              type === "message"
                ? "message-own"
                : type === "response"
                ? "message-response"
                : "message-typing"
            } `}>
            <div className="message-header">
              <span className="message-author">{from.name}</span>
              <span className="message-time">{time}</span>
            </div>
            <div
              className={
                type === "typing" ? "typing-indicator" : "message-bubble"
              }>
              {text ? text : "печатает..."}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
