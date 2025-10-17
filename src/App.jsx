
import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchPosts, setCurrentPage, toggleViewMode } from "./store/postSlice";
import {
  Box,
  Typography,
  CircularProgress,
  Pagination,
  IconButton,
  Avatar,
  Divider,
  Fade,
  Button,
} from "@mui/material";
import { ViewModule, ViewList } from "@mui/icons-material";
import PostCard from "./components/PostCard";
import PostListItem from "./components/PostListItem";
import FeedbackModal from "./components/FeedbackModal";

const App = () => {
  const dispatch = useDispatch();
  const { posts, status, currentPage, postsPerPage, viewMode } = useSelector(
    (state) => state.posts
  );
  const [openFeedback, setOpenFeedback] = useState(false);

  useEffect(() => {
    if (status === "idle") dispatch(fetchPosts());
  }, [dispatch, status]);

  const indexOfLast = currentPage * postsPerPage;
  const indexOfFirst = indexOfLast - postsPerPage;
  const currentPosts = posts.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(posts.length / postsPerPage);

  const handlePageChange = (_, value) => dispatch(setCurrentPage(value));

  const handleOpenFeedback = () => {
    setOpenFeedback(true);
  };

  const handleCloseFeedback = () => {
    setOpenFeedback(false);
  };

  return (
    <Box
      sx={{
        display: "flex",
        minHeight: "100vh",
        bgcolor: "#f0f7ff",
        fontFamily: "Inter, sans-serif",
      }}
    >
      {/* Sidebar */}
      <Box
        sx={{
          width: 240,
          bgcolor: "white",
          borderRight: "1px solid #e5e7eb",
          p: 3,
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-start",
          boxShadow: "2px 0 8px rgba(0,0,0,0.05)",
        }}
      >
        {/* Greeting Section */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            mb: 3,
            p: 2,
            bgcolor: "white",
            borderRadius: "12px 0 0 12px",
            border: "1px solid #e5e7eb",
          }}
        >
          <Avatar
            src="https://i.pravatar.cc/100"
            sx={{ width: 40, height: 40, mr: 2 }}
          />
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 600, color: "#111827", mb: 0.5, fontSize: "1rem" }}>
              Hi Reader,
            </Typography>
            <Typography variant="body2" sx={{ color: "#6b7280", fontSize: "0.875rem" }}>
              Here's your News!
            </Typography>
          </Box>
        </Box>

        {/* View Toggle */}
        <Box sx={{ mb: 4 }}>
          <Typography
            variant="subtitle2"
            sx={{
              fontWeight: 600,
              color: "#374151",
              mb: 1.5,
              fontSize: "0.875rem",
            }}
          >
            View Toggle
          </Typography>
          <Box
            sx={{
              display: "flex",
              borderRadius: 2,
              overflow: "hidden",
              bgcolor: "#f8fafc",
              boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
              transition: "all 0.2s ease",
            }}
          >
            <IconButton
              onClick={() => dispatch(toggleViewMode())}
              sx={{
                flex: 1,
                p: 1,
                bgcolor: viewMode === "card" ? "#ecfdf5" : "transparent",
                color: viewMode === "card" ? "#166534" : "#64748b",
                borderRight: viewMode === "card" ? "1px solid #bbf7d0" : "none",
                "&:hover": {
                  bgcolor: viewMode === "card" ? "#d1fae5" : "#f1f5f9",
                },
                transition: "all 0.2s ease",
              }}
            >
              <ViewModule sx={{ fontSize: 20 }} />
            </IconButton>
            <IconButton
              onClick={() => dispatch(toggleViewMode())}
              sx={{
                flex: 1,
                p: 1,
                bgcolor: viewMode === "list" ? "#ecfdf5" : "transparent",
                color: viewMode === "list" ? "#166534" : "#64748b",
                borderLeft: viewMode === "list" ? "1px solid #bbf7d0" : "none",
                "&:hover": {
                  bgcolor: viewMode === "list" ? "#d1fae5" : "#f1f5f9",
                },
                transition: "all 0.2s ease",
              }}
            >
              <ViewList sx={{ fontSize: 20 }} />
            </IconButton>
          </Box>
        </Box>

        <Divider sx={{ my: 2 }} />

        {/* Feedback Section */}
        <Box sx={{ mt: 2 }}>
          <Typography
            variant="body2"
            sx={{
              fontWeight: 500,
              color: "#374151",
              mb: 1.5,
              fontSize: "0.875rem",
            }}
          >
            Have a Feedback?
          </Typography>
          <Button
            onClick={handleOpenFeedback}
            variant="contained"
            fullWidth
            sx={{
              bgcolor: "#ecfdf5",
              color: "#166534",
              borderRadius: 2,
              textTransform: "none",
              fontWeight: 500,
              px: 2,
              py: 1,
              fontSize: "0.875rem",
              border: "1px solid #bbf7d0",
              "&:hover": {
                bgcolor: "#d1fae5",
                border: "1px solid #86efac",
              },
            }}
          >
            We’re Listening!
          </Button>
        </Box>
      </Box>

      {/* Content */}
      <Box sx={{ flexGrow: 1, p: { xs: 2, md: 4 } }}>
        {status === "loading" ? (
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              height: "80vh",
            }}
          >
            <CircularProgress />
          </Box>
        ) : (
          <>
            <Fade in>
              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns:
                    viewMode === "card" ? "repeat(auto-fill, minmax(300px, 1fr))" : "1fr",
                  gap: viewMode === "card" ? 2.5 : 1.5,
                  transition: "all 0.3s ease",
                  mb: 3,
                }}
              >
                {currentPosts.map((post) =>
                  viewMode === "card" ? (
                    <PostCard key={post.id} post={post} />
                  ) : (
                    <PostListItem key={post.id} post={post} />
                  )
                )}
              </Box>
            </Fade>
            {totalPages > 1 && (
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "center",
                  mt: 4,
                }}
              >
                <Pagination
                  count={totalPages}
                  page={currentPage}
                  onChange={handlePageChange}
                  color="primary"
                  shape="rounded"
                  sx={{
                    "& .MuiPaginationItem-root": {
                      borderRadius: "8px",
                      mx: 0.5,
                      minWidth: "40px",
                      height: "40px",
                      color: "#6b7280",
                      "&.Mui-selected": {
                        bgcolor: "#3b82f6",
                        color: "white",
                      },
                      "&:hover": {
                        bgcolor: "#dbeafe",
                      },
                    },
                  }}
                />
              </Box>
            )}
          </>
        )}
      </Box>

      <FeedbackModal open={openFeedback} onClose={handleCloseFeedback} />
    </Box>
  );
};

export default App;