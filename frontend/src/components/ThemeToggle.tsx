import { IconButton } from '@mui/material';
import Brightness4Icon from '@mui/icons-material/Brightness4';
import Brightness7Icon from '@mui/icons-material/Brightness7';
import { useTheme } from '../context/useTheme';

export default function ThemeToggle() {
  const { toggleColorMode, mode } = useTheme();

  return (
    <IconButton 
      onClick={toggleColorMode} 
      color="inherit"
      sx={{ ml: 1 }}
      aria-label={mode === 'dark' ? 'Toggle light mode' : 'Toggle dark mode'}
    >
      {mode === 'dark' ? <Brightness7Icon /> : <Brightness4Icon />}
    </IconButton>
  );
}
