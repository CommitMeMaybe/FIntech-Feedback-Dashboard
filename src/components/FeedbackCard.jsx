import React from "react";
import { 
  MessageCircle, 
  Twitter, 
  Facebook, 
  Instagram, 
  Globe,
  MoreHorizontal
} from "lucide-react";

const getStatusColor = (status) => {
  switch (status) {
    case "IN PROGRESS": return { bg: "#eff6ff", text: "#1447e6" };
    case "RESOLVED": return { bg: "#f3f4f6", text: "#364153" };
    case "PENDING": return { bg: "#fff7ed", text: "#ca3500" };
    default: return { bg: "#f3f4f6", text: "#364153" };
  }
};

const getSentimentColor = (sentiment) => {
  switch (sentiment) {
    case "positive": return "#008236";
    case "negative": return "#c10007";
    case "neutral": return "#364153";
    default: return "#364153";
  }
};

const getSentimentEmoji = (sentiment) => {
  switch (sentiment) {
    case "positive": return "😊";
    case "negative": return "😞";
    case "neutral": return "😐";
    default: return "😐";
  }
};

const getSourceIcon = (source) => {
  switch (source) {
    case "twitter": return <Twitter size={12} />;
    case "facebook": return <Facebook size={12} />;
    case "instagram": return <Instagram size={12} />;
    default: return <Globe size={12} />;
  }
};

const FeedbackCard = ({ post, user, comments }) => {
  // Mock metadata based on post ID to keep it consistent on re-renders if we don't have a state
  const statuses = ["IN PROGRESS", "RESOLVED", "PENDING"];
  const sources = ["twitter", "facebook", "instagram", "web"];
  const sentiments = ["positive", "neutral", "negative"];
  
  const status = statuses[post.id % 3];
  const source = sources[post.id % 4];
  const sentiment = sentiments[post.id % 3];
  const time = `${(post.id % 12) + 1} hours ago`;
  
  const style = getStatusColor(status);

  return (
    <div className="feedback-card">
      <div className="card-header">
        <div className="user-avatar-group">
          <div className="avatar" style={{ backgroundColor: `hsl(${post.userId * 40}, 70%, 50%)` }}>
            {user.name?.[0]}
          </div>
          <div className="user-meta">
            <div className="name-status">
              <span className="user-name">{user.name}</span>
              <span className="user-handle">@{user.username}</span>
              <span className="status-badge" style={{ backgroundColor: style.bg, color: style.text }}>
                {status}
              </span>
            </div>
            <div className="source-time">
              <span className="source-icon">{getSourceIcon(source)}</span>
              <span className="source-name">{source}</span>
              <span className="dot">•</span>
              <span className="time">{time}</span>
            </div>
          </div>
        </div>
      </div>
      
      <div className="card-body">
        <h3 className="post-title">{post.title}</h3>
        <p className="post-body">{post.body}</p>
      </div>
      
      <div className="card-footer">
        <div className="footer-left">
          <div className="interaction-item">
            <MessageCircle size={14} />
            <span>{comments.length}</span>
          </div>
          <div className="sentiment-badge" style={{ color: getSentimentColor(sentiment) }}>
            <span>{getSentimentEmoji(sentiment)}</span>
            <span>{sentiment}</span>
          </div>
        </div>
        <button className="more-btn">
          <MoreHorizontal size={16} />
        </button>
      </div>
    </div>
  );
};

export default FeedbackCard;
