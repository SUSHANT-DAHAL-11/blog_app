import { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../context/useAuth";
import type { Post } from "../types";
import {
  Box,
  Typography,
  Card,
  CardContent,
  CardActions,
  Button,
  Alert,
} from "@mui/material";
import { Layout } from "./Layout";

const Home = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { user, token } = useAuth();

  const fetchPosts = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      console.log('Fetching posts...');
      const response = await axios.get("http://localhost:5000/api/posts");
      console.log('Response:', response.data);
      // Sort posts by date, newest first
      const sortedPosts = response.data.sort((a: Post, b: Post) => 
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
      setPosts(sortedPosts);
    } catch (error) {
      console.error("Error fetching posts:", error);
      setError(error instanceof Error ? error.message : 'Failed to fetch posts');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  const handleDelete = async (postId: string) => {
    if (!token || !user) return;
    
    try {
      await axios.delete(
        `http://localhost:5000/api/posts/${postId}`,
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );
      fetchPosts();
    } catch (error) {
      console.error("Error deleting post:", error);
    }
  };

  return (
    <Layout>
      {/* Welcome Section */}
      <Box 
        sx={{ 
          mb: 6,
          textAlign: "center"
        }}
      >
        <Typography variant="h4" component="h1" gutterBottom>
          Welcome to Freedom
        </Typography>
        <Typography variant="subtitle1" color="text.secondary" gutterBottom>
          {user ? "Share your thoughts with the world" : "Join us and start sharing your thoughts"}
        </Typography>
        {!user && (
          <Button
            component={Link}
            to="/signup"
            variant="contained"
            color="primary"
            sx={{ mt: 2 }}
          >
            Get Started
          </Button>
        )}
      </Box>

      {/* Posts Status */}
      {loading && (
        <Typography align="center">Loading posts...</Typography>
      )}
      
      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      {/* Posts Grid */}
      {!loading && !error && (
        <Box sx={{ 
          display: 'grid', 
          gridTemplateColumns: { 
            xs: '1fr', 
            md: 'repeat(2, 1fr)', 
            lg: 'repeat(3, 1fr)' 
          },
          gap: 3,
          maxWidth: "1400px",
          mx: "auto",
          width: "100%"
        }}>
          {posts.length === 0 ? (
            <Typography align="center">No posts yet. Be the first to share!</Typography>
          ) : (
            posts.map((post) => (
          <Card 
            key={post._id} 
            sx={{ 
              display: 'flex',
              flexDirection: 'column',
              height: '100%',
              transition: 'transform 0.2s, box-shadow 0.2s',
              '&:hover': {
                transform: 'translateY(-4px)',
                boxShadow: 4
              }
            }}
          >
            <CardContent sx={{ flexGrow: 1 }}>
              <Typography variant="h6" gutterBottom>
                {post.author.name}
              </Typography>
              <Typography variant="body1" sx={{ mb: 2 }}>
                {post.content}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {new Date(post.createdAt).toLocaleString()}
              </Typography>
            </CardContent>
            {(user?.isAdmin || user?.id === post.author._id) && (
              <CardActions>
                <Button
                  size="small"
                  color="error"
                  onClick={() => handleDelete(post._id)}
                  sx={{ ml: 'auto' }}
                >
                  Delete
                </Button>
              </CardActions>
            )}
          </Card>
          ))
          )}
        </Box>
      )}
    </Layout>
  );
};

export default Home;