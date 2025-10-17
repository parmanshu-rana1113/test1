
import {
  Card,
  CardContent,
  Typography,
  IconButton,
} from "@mui/material";
import { Close } from "@mui/icons-material";
import { useDispatch } from "react-redux";
import { removePost } from "../store/postSlice";

const PostCard = ({ post }) => {
  const dispatch = useDispatch();

  return (
    <Card
      sx={{
        position: "relative",
        borderRadius: 3,
        boxShadow: "0 1px 3px rgba(0,0,0,0.1), 0 4px 12px rgba(0,0,0,0.05)",
        overflow: "hidden",
        transition: "all 0.3s ease",
        bgcolor: "white",
        "&:hover": {
          boxShadow: "0 8px 25px rgba(0,0,0,0.1)",
          transform: "translateY(-2px)",
        },
      }}
    >
      {/* Close Button */}
      <IconButton
        onClick={() => dispatch(removePost(post.id))}
        sx={{
          position: "absolute",
          top: 8,
          right: 8,
          width: 24,
          height: 24,
          bgcolor: "rgba(255,255,255,0.9)",
          color: "#9ca3af",
          "&:hover": {
            bgcolor: "white",
            color: "#6b7280",
          },
          zIndex: 1,
          boxShadow: "0 1px 2px rgba(0,0,0,0.05)",
        }}
      >
        <Close sx={{ fontSize: 16 }} />
      </IconButton>

      <CardContent sx={{ p: 2.5, pt: 2 }}>
        <Typography
          variant="h6"
          sx={{
            mb: 1.5,
            fontWeight: 600,
            color: "#111827",
            lineHeight: 1.3,
            fontSize: "1rem",
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {post.title}
        </Typography>
        <Typography
          variant="body2"
          sx={{
            color: "#6b7280",
            lineHeight: 1.5,
            mb: 2,
            display: "-webkit-box",
            WebkitLineClamp: 3,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {post.body}
        </Typography>
        <Typography
          variant="caption"
          sx={{
            color: "#9ca3af",
            fontWeight: 500,
            fontSize: "0.75rem",
          }}
        >
          Mon, 21 Dec 2020 14:57 GMT
        </Typography>
      </CardContent>
    </Card>
  );
};

export default PostCard;