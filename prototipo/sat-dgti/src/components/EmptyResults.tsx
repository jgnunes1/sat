import { Box, Button, Typography } from '@mui/material'
import SearchOffOutlinedIcon from '@mui/icons-material/SearchOffOutlined'

type EmptyResultsProps = {
  title: string
  description: string
  onClear?: () => void
}

export default function EmptyResults({ title, description, onClear }: EmptyResultsProps) {
  return (
    <Box sx={{ display: 'grid', justifyItems: 'center', gap: 1, px: 2, py: 4, textAlign: 'center' }}>
      <Box sx={{ display: 'grid', placeItems: 'center', width: 48, height: 48, borderRadius: '50%', bgcolor: '#edf4fa', color: 'primary.main' }}>
        <SearchOffOutlinedIcon />
      </Box>
      <Box role="status">
        <Typography component="p" sx={{ fontWeight: 700 }}>{title}</Typography>
        <Typography variant="body2" color="text.secondary">{description}</Typography>
      </Box>
      {onClear && (
        <Button size="small" variant="outlined" onClick={onClear} sx={{ mt: 1, textTransform: 'none' }}>
          Limpar filtros
        </Button>
      )}
    </Box>
  )
}
