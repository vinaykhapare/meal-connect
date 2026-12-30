import Button from '@mui/joy/Button';
import Card from '@mui/joy/Card';
import CardContent from '@mui/joy/CardContent';
import CircularProgress from '@mui/joy/CircularProgress';
import Typography from '@mui/joy/Typography';
import RestaurantIcon from '@mui/icons-material/Restaurant';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { Link } from 'react-router-dom';

export default function Donatecard() {
  return (
    <Card
      variant="solid"
      color="primary"
      invertedColors
      sx={{
        borderRadius: "12px",
        p: 2,
        boxShadow: "none",
      }}
    >
      <CardContent
        orientation="horizontal"
        sx={{
          alignItems: "center",
          justifyContent: "space-between",
          gap: 2,
          flexWrap: "wrap",
        }}
      >
        <div className="flex items-center gap-3.5">
          <CircularProgress
            size="lg"
            determinate
            value={20}
            aria-label="Donation goal progress"
          >
            <RestaurantIcon aria-hidden="true" />
          </CircularProgress>
          <div>
            <Typography level="body-xs" sx={{ opacity: 0.85 }}>
              Total Donation
            </Typography>
            <Typography
              level="h3"
              sx={{
                fontWeight: 700,
                fontVariantNumeric: "tabular-nums",
                lineHeight: 1.15,
              }}
            >
              200
            </Typography>
          </div>
        </div>

        <div className="flex items-center gap-2 ml-auto">
          <Button
            variant="soft"
            size="sm"
            disabled
            sx={{ borderRadius: "8px", fontSize: "0.75rem" }}
          >
            Increase Donation
          </Button>
          <Button
            component={Link}
            to="/donate"
            variant="solid"
            size="sm"
            endDecorator={<ArrowForwardIcon aria-hidden="true" sx={{ fontSize: 14 }} />}
            sx={{ borderRadius: "8px", fontWeight: 600, px: 2 }}
          >
            Donate
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
