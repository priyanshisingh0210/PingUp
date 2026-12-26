
import { BadgeCheck, Heart, MessageCircle, Share2 } from "lucide-react";
import moment from "moment";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { useAuth } from "@clerk/react";
import api from "../api/axios";
import toast from "react-hot-toast";

const PostCard = ({ post }) => {
  const postWithHashtags = (post.content || "").replace(
    /(#\w+)/g,
    '<span class="text-indigo-600">$1</span>'
  );

  const [likes, setLikes] = useState(post.likes_count || []);
  const [shares, setShares] = useState(post.shares_count || 0);
  const [sharing, setSharing] = useState(false);
  const [comments, setComments] = useState(post.comments || []);
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState("");
  const [sendingComment, setSendingComment] = useState(false);

  const currentUser = useSelector((state) => state.user.value);
  const { getToken } = useAuth();
  const navigate = useNavigate();

  // Add Comment
  const handleComment = async () => {
    if (!commentText.trim()) {
      return toast.error("Please write a comment");
    }

    setSendingComment(true);

    try {
      const { data } = await api.post(
        "/api/post/comment",
        {
          postId: post._id,
          text: commentText,
        },
        {
          headers: {
            Authorization: `Bearer ${await getToken()}`,
          },
        }
      );

      if (data.success) {
        setComments(data.comments);
        setCommentText("");
        toast.success("Comment added successfully");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    } finally {
      setSendingComment(false);
    }
  };

  // Share Post
  const handleShare = async () => {
    if (sharing) return;

    setSharing(true);

    try {
      const shareUrl = `${window.location.origin}/?postId=${post._id}`;

      // Copy the unique post link
      await navigator.clipboard.writeText(shareUrl);

      // Update share count in MongoDB
      const { data } = await api.post(
        "/api/post/share",
        { postId: post._id },
        {
          headers: {
            Authorization: `Bearer ${await getToken()}`,
          },
        }
      );

      if (data.success) {
        setShares(data.shares_count);
        toast.success("Post link copied successfully!");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    } finally {
      setSharing(false);
    }
  };

  // Like Post
  const handleLike = async () => {
    try {
      const { data } = await api.post(
        "/api/post/like",
        { postId: post._id },
        {
          headers: {
            Authorization: `Bearer ${await getToken()}`,
          },
        }
      );

      if (data.success) {
        toast.success(data.message);

        setLikes((prev) => {
          if (prev.includes(currentUser._id)) {
            return prev.filter((id) => id !== currentUser._id);
          } else {
            return [...prev, currentUser._id];
          }
        });
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow p-4 space-y-4 w-full max-w-2xl">

      {/* User Info */}
      <div
        onClick={() => navigate(`/profile/${post.user._id}`)}
        className="inline-flex items-center gap-3 cursor-pointer"
      >
        <img
          src={post.user.profile_picture}
          alt="profile"
          className="w-10 h-10 rounded-full shadow"
        />

        <div>
          <div className="flex items-center space-x-1">
            <span>{post.user.full_name}</span>
            <BadgeCheck className="w-4 h-4 text-blue-500" />
          </div>

          <div className="text-gray-500 text-sm">
            @{post.user.username} • {moment(post.createdAt).fromNow()}
          </div>
        </div>
      </div>

      {/* Content */}
      {post.content && (
        <div
          className="text-gray-800 text-sm whitespace-pre-line"
          dangerouslySetInnerHTML={{ __html: postWithHashtags }}
        />
      )}

      {/* Images */}
      <div className="grid grid-cols-2 gap-2">
        {(post.image_urls || []).map((image, index) => (
          <img
            src={image}
            key={index}
            alt="image"
            className={`w-full h-48 object-cover rounded-lg ${
              post.image_urls.length === 1 && "col-span-2 h-auto"
            }`}
          />
        ))}
      </div>

      {/* Actions */}
      <div className="flex items-center gap-4 text-gray-600 text-sm pt-2 border-t border-gray-300">

        {/* Like */}
        <div className="flex items-center gap-1">
          <Heart
            className={`w-4 h-4 cursor-pointer ${
              likes.includes(currentUser._id)
                ? "text-red-500 fill-red-500"
                : ""
            }`}
            onClick={handleLike}
          />
          <span>{likes.length}</span>
        </div>

        {/* Comment */}
        <div
          className="flex items-center gap-1 cursor-pointer hover:text-indigo-600"
          onClick={() => setShowComments((prev) => !prev)}
        >
          <MessageCircle className="w-4 h-4" />
          <span>{comments.length}</span>
        </div>

        {/* Share */}
        <div
          className={`flex items-center gap-1 cursor-pointer hover:text-indigo-600 ${
            sharing ? "opacity-50 pointer-events-none" : ""
          }`}
          onClick={handleShare}
          title="Copy post link"
        >
          <Share2 className="w-4 h-4" />
          <span>{sharing ? "Sharing..." : shares}</span>
        </div>

      </div>

      {/* Comments Section */}
      {showComments && (
        <div className="border-t border-gray-200 pt-4 space-y-4">

          {/* Existing Comments */}
          <div className="space-y-3 max-h-60 overflow-y-auto">

            {comments.length > 0 ? (
              comments.map((comment, index) => (
                <div
                  key={comment._id || index}
                  className="flex gap-2"
                >
                  <img
                    src={comment.user?.profile_picture || ""}
                    alt="profile"
                    className="w-8 h-8 rounded-full object-cover"
                  />

                  <div className="bg-gray-100 rounded-lg px-3 py-2 flex-1">
                    <p className="text-sm font-medium">
                      {comment.user?.full_name || "User"}
                    </p>

                    <p className="text-sm text-gray-700">
                      {comment.text}
                    </p>

                    <p className="text-xs text-gray-400 mt-1">
                      {moment(comment.createdAt).fromNow()}
                    </p>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-sm text-gray-500 text-center">
                No comments yet. Be the first to comment!
              </p>
            )}

          </div>

          {/* Write a Comment */}
          <div className="flex items-center gap-2">

            <input
              type="text"
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !sendingComment) {
                  handleComment();
                }
              }}
              placeholder="Write a comment..."
              className="flex-1 border border-gray-300 rounded-full px-4 py-2 text-sm outline-none focus:border-indigo-500"
            />

            <button
              onClick={handleComment}
              disabled={sendingComment || !commentText.trim()}
              className="bg-indigo-600 text-white px-4 py-2 rounded-full text-sm hover:bg-indigo-700 disabled:opacity-50"
            >
              {sendingComment ? "Sending..." : "Send"}
            </button>

          </div>
        </div>
      )}

    </div>
  );
};

export default PostCard;
