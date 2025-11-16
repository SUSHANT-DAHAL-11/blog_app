import { Box, Container, Typography, useTheme, AppBar, Toolbar, Button } from '@mui/material';
import { ReactNode } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/useAuth';
import ThemeToggle from './ThemeToggle';

interface LayoutProps {
  children: ReactNode;
  maxWidth?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
}

export const Layout = ({ children, maxWidth = 'lg' }: LayoutProps) => {
  const theme = useTheme();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100vh',
        width: '100%',
        bgcolor: theme.palette.background.default,
      }}
    >
      <AppBar position="static" color="transparent" elevation={0}>
        <Toolbar>
          <Typography
            component={Link}
            to="/"
            variant="h4"
            sx={{
              color: theme.palette.primary.main,
              textDecoration: 'none',
              fontWeight: 'bold',
              flexGrow: 1,
              '&:hover': {
                color: theme.palette.primary.dark,
              },
            }}
          >
            Freedom
          </Typography>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Button
              component={Link}
              to="/"
              color="inherit"
            >
              Home
            </Button>
            
            {user && (
              <>
                <Button
                  component={Link}
                  to="/my-posts"
                  color="inherit"
                >
                  My Posts
                </Button>
                <Button
                  variant="contained"
                  color="primary"
                  component={Link}
                  to="/create-post"
                  sx={{
                    '&:hover': {
                      backgroundColor: theme.palette.primary.dark,
                    },
                  }}
                >
                  Create Post
                </Button>
              </>
            )}
            
            <ThemeToggle />
            
            {user ? (
              <Button color="inherit" onClick={handleLogout}>
                Logout
              </Button>
            ) : (
              <>
                <Button component={Link} to="/login" color="inherit">
                  Login
                </Button>
                <Button component={Link} to="/signup" color="inherit">
                  Sign Up
                </Button>
              </>
            )}
          </Box>
        </Toolbar>
      </AppBar>

      <Container
        maxWidth={maxWidth}
        sx={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          py: 4,
          px: { xs: 2, sm: 4, md: 6, lg: 8 },
        }}
      >
        {children}
      </Container>
    </Box>
  );
};
