import { useState, type FormEvent, type KeyboardEvent } from 'react';
import {
  LuArrowUp,
  LuBot,
  LuCode,
  LuSparkles,
  LuTrash2,
  LuUserRound,
} from 'react-icons/lu';
import { useChatBot } from '../hooks/useChatbot';
import Markdown from 'react-markdown';
import useChatScroll from '../hooks/useChatScroll';

const suggestions = [
  'What can this app do?',
  'How is it built?',
  'How would you improve it?',
];

const ChatComponent = () => {
  const [input, setInput] = useState('');
  const { messages, isLoading, sendMessage, clearMessages } = useChatBot();
  const ref = useChatScroll(messages);

  const handleSend = (event?: FormEvent) => {
    event?.preventDefault();
    if (!input.trim() || isLoading) return;

    sendMessage(input);
    setInput('');
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      handleSend();
    }
  };

  return (
    <section className="chat-shell" aria-label="AI chat">
      <header className="chat-header">
        <div className="brand">
          <span className="brand-mark" aria-hidden="true">
            <LuSparkles />
          </span>
          <div>
            <p className="brand-name">Astra</p>
            <p className="brand-status">
              <span className="status-dot" />
              AI assistant
            </p>
          </div>
        </div>
        <button
          type="button"
          className="icon-button"
          onClick={clearMessages}
          disabled={messages.length === 0 || isLoading}
          aria-label="Clear conversation"
          title="Clear conversation"
        >
          <LuTrash2 />
        </button>
      </header>

      <div ref={ref} className="chat-messages" aria-live="polite">
        {messages.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">
              <LuBot />
            </div>
            <h1>How can I help you today?</h1>
            <p>Ask a question or choose a prompt to get started.</p>
            <div className="suggestions" aria-label="Suggested prompts">
              {suggestions.map((suggestion) => (
                <button
                  type="button"
                  key={suggestion}
                  onClick={() => {
                    setInput(suggestion);
                    sendMessage(suggestion);
                  }}
                >
                  <LuCode />
                  <span>{suggestion}</span>
                  <LuArrowUp />
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="message-list">
            {messages.map((message) => (
              <article
                key={message.id}
                className={`message-row ${message.sender}`}
              >
                <div className="avatar" aria-hidden="true">
                  {message.sender === 'user' ? <LuUserRound /> : <LuBot />}
                </div>
                <div className="message-content">
                  <div className="message-meta">
                    {message.sender === 'user' ? 'You' : 'Astra'}
                  </div>
                  <div className="message-bubble">
                    <Markdown>{message.text}</Markdown>
                  </div>
                </div>
              </article>
            ))}
            {isLoading && (
              <article className="message-row bot" aria-label="Astra is typing">
                <div className="avatar" aria-hidden="true">
                  <LuBot />
                </div>
                <div className="message-content">
                  <div className="message-meta">Astra</div>
                  <div className="typing" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                  </div>
                </div>
              </article>
            )}
          </div>
        )}
      </div>

      <form className="composer" onSubmit={handleSend}>
        <textarea
          rows={1}
          className="composer-input"
          placeholder="Ask Astra anything..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          aria-label="Message"
          disabled={isLoading}
        />
        <button
          type="submit"
          className="send-button"
          disabled={!input.trim() || isLoading}
          aria-label="Send message"
        >
          <LuArrowUp />
        </button>
      </form>
      <p className="chat-disclaimer">Astra can make mistakes. Check important information.</p>
    </section>
  );
};

export default ChatComponent;
