import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Button, Typography } from '@mui/joy';
import HomeIcon from '@mui/icons-material/Home';

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      style={{
        minHeight: '72vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '2rem 1.5rem',
      }}
    >
      <div
        className="font-serif tabular-nums"
        style={{
          fontSize: 'clamp(4.5rem, 12vw, 7.5rem)',
          fontWeight: 700,
          lineHeight: 1,
          color: '#2196f3',
          marginBottom: '1rem',
        }}
      >
        404
      </div>

      <Typography level="h2" sx={{ mb: 1.5, fontWeight: 600 }}>
        Page Not Found
      </Typography>

      <Typography
        level="body-lg"
        sx={{
          mb: 4,
          maxWidth: '480px',
          color: 'text.secondary',
          lineHeight: 1.65,
        }}
      >
        The page you are looking for might have been removed, had its name changed,
        or is temporarily unavailable.
      </Typography>

      <Button
        onClick={() => navigate('/')}
        startDecorator={<HomeIcon aria-hidden="true" />}
        size="lg"
        variant="solid"
        color="primary"
        sx={{
          borderRadius: '10px',
          px: 3.5,
          fontWeight: 600,
        }}
      >
        Back to Home
      </Button>
    </motion.div>
  );
};

export default NotFound;