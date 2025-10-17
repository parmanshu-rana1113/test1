
import {
  Card,
  CardContent,
  Typography,
  IconButton,
} from "@mui/material";
import { Close } from "@mui/icons-material";
import { useDispatch } from "react-redux";
import { removePost } from "../store/postSlice";

const PostListItem = ({ post }) => {
  const dispatch = useDispatch();

  return (
    <Card
      sx={{
        position: "relative",
        display: "flex",
        flexDirection: "column",
        borderRadius: 2.5,
        p: 2,
        boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
        transition: "all 0.25s ease",
        bgcolor: "white",
        "&:hover": {
          boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
          transform: "translateY(-1px)",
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

      <CardContent sx={{ flexGrow: 1, pt: 1, pb: 1 }}>
        <Typography
          variant="h6"
          sx={{
            fontWeight: 600,
            mb: 1,
            color: "#111827",
            fontSize: "0.95rem",
            lineHeight: 1.3,
            display: "-webkit-box",
            WebkitLineClamp: 1,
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
            lineHeight: 1.4,
            mb: 1.5,
            display: "-webkit-box",
            WebkitLineClamp: 2,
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

export default PostListItem;