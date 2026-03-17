import type { GridProps } from '@mui/material/Grid';
import type { IUserProfile, IUserProfilePost } from 'src/types/user';

import { useState } from 'react';

import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import Tab from '@mui/material/Tab';
import Card from '@mui/material/Card';
import Tabs from '@mui/material/Tabs';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import Typography from '@mui/material/Typography';
import CircularProgress from '@mui/material/CircularProgress';

import { Iconify } from 'src/components/iconify';

// ----------------------------------------------------------------------

type Props = GridProps & {
  info: IUserProfile;
  posts: IUserProfilePost[];
};

type ProfileTabValue = 'profile' | 'experience' | 'diplomas' | 'availability';

export function ProfileHome({ info, sx, ...other }: Props) {
  const completion = 80;
  const [selectedTab, setSelectedTab] = useState<ProfileTabValue>('experience');

  const renderCompletionCard = () => (
    <Card sx={{ p: 3, bgcolor: 'background.paper' }}>
      <Stack spacing={2}>
        <Typography variant="subtitle1">Profil</Typography>

        <Stack
          direction="row"
          alignItems="center"
          justifyContent="space-between"
          spacing={2}
          sx={{ bgcolor: 'grey.100', borderRadius: 1, px: 1.5, py: 1 }}
        >
          <Typography variant="body2" color="text.secondary">
            Expérience
          </Typography>

          <Box sx={{ position: 'relative', display: 'inline-flex' }}>
            <CircularProgress variant="determinate" value={completion} size={64} thickness={4} />
            <Box
              sx={{
                top: 0,
                left: 0,
                bottom: 0,
                right: 0,
                display: 'flex',
                position: 'absolute',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Typography variant="subtitle2" component="div">
                {completion}%
              </Typography>
            </Box>
          </Box>
        </Stack>

        <Divider />

        <Stack spacing={1.5}>
          <Stack direction="row" spacing={1} alignItems="center">
            <Iconify icon="solar:calendar-date-bold" width={20} sx={{ color: 'success.main' }} />
            <Typography variant="body2">Disponible dès juillet 2024</Typography>
          </Stack>

          <Button
            fullWidth
            variant="outlined"
            size="small"
            startIcon={<Iconify icon="solar:add-circle-bold" />}
          >
            Ajouter
          </Button>

          <Stack direction="row" spacing={1} alignItems="center">
            <Iconify icon="solar:letter-bold" width={20} />
            <Typography variant="body2">{info.email}</Typography>
          </Stack>
        </Stack>
      </Stack>
    </Card>
  );

  const renderDiplomasCard = () => (
    <Card sx={{ p: 3 }}>
      <Typography variant="subtitle1" sx={{ mb: 1 }}>
        Diplômes &amp; Formations
      </Typography>
      <Button
        fullWidth
        variant="outlined"
        size="small"
        startIcon={<Iconify icon="solar:add-circle-bold" />}
      >
        Ajouter un diplôme
      </Button>
    </Card>
  );

  const renderExperienceCard = () => (
    <Card sx={{ overflow: 'hidden' }}>
      <Box sx={{ px: 3, pt: 3, pb: 2 }}>
        <Tabs
          value={selectedTab}
          onChange={(_, value: ProfileTabValue) => setSelectedTab(value)}
          variant="fullWidth"
          TabIndicatorProps={{ sx: { display: 'none' } }}
          sx={{
            bgcolor: 'grey.100',
            borderRadius: 1,
            p: 0.5,
            width: 1,
            '& .MuiTab-root': {
              borderRadius: 1,
              minHeight: 36,
              flex: 1,
              minWidth: 0,
              px: 2,
              py: 0.75,
              textTransform: 'none',
              fontWeight: 600,
              color: 'text.secondary',
            },
            '& .MuiTab-root.Mui-selected': {
              bgcolor: 'success.main',
              color: 'common.white',
              boxShadow: (theme) => theme.shadows[1],
            },
          }}
        >
          <Tab label="Profil" value="profile" />
          <Tab label="Expérience" value="experience" />
          <Tab label="Diplômes & formations" value="diplomas" />
          <Tab label="Disponibilités" value="availability" />
        </Tabs>
      </Box>

      <Divider />

      <Box sx={{ p: 3 }}>
        {selectedTab === 'profile' && (
          <Stack spacing={1.5}>
            <Typography variant="subtitle1">Profil</Typography>
            <Typography variant="body2" color="text.secondary">
              Section en cours d&apos;intégration.
            </Typography>
          </Stack>
        )}

        {selectedTab === 'experience' && (
          <Stack spacing={3}>
            <Stack
              direction={{ xs: 'column', md: 'row' }}
              spacing={2}
              alignItems={{ xs: 'flex-start', md: 'center' }}
              justifyContent="space-between"
            >
              <Stack spacing={1.5}>
                <Typography variant="h6">Expérience</Typography>
                <Button
                  variant="contained"
                  startIcon={<Iconify icon="mingcute:add-line" />}
                  sx={{
                    alignSelf: 'flex-start',
                    bgcolor: 'success.main',
                    '&:hover': { bgcolor: 'success.dark' },
                  }}
                >
                  Ajouter une expérience
                </Button>
              </Stack>

              <Box
                sx={{
                  width: 1,
                  maxWidth: 560,
                  flex: { md: '0 0 560px' },
                  bgcolor: 'grey.100',
                  borderRadius: 1,
                  p: 2,
                }}
              >
                <Typography variant="body2" sx={{ mb: 1 }}>
                  Les clubs verront votre profil tel qu&apos;il apparaît ci-dessus, avec votre CV en complément.
                </Typography>
                <Button
                  variant="contained"
                  size="small"
                  startIcon={<Iconify icon="solar:import-bold" />}
                  sx={{
                    bgcolor: 'success.main',
                    '&:hover': { bgcolor: 'success.dark' },
                  }}
                >
                  Voir mon CV
                </Button>
              </Box>
            </Stack>

            <Divider sx={{ width: { xs: 1, md: '100%' } }} />

            <Box>
              <Stack
                direction={{ xs: 'column', sm: 'row' }}
                spacing={1}
                alignItems={{ xs: 'flex-start', sm: 'center' }}
                justifyContent="space-between"
              >
                <Stack spacing={0.5}>
                  <Stack direction="row" spacing={1} alignItems="center">
                    <Iconify icon="solar:case-minimalistic-bold" width={18} sx={{ color: 'success.main' }} />
                    <Typography variant="subtitle1">Éducateur Jeunes U15-U17</Typography>
                  </Stack>
                  <Stack direction="row" spacing={1} alignItems="center">
                    <Iconify icon="mingcute:location-fill" width={18} sx={{ color: 'text.secondary' }} />
                    <Typography variant="body2" color="text.secondary">
                      FC Lorient, Lorient, Bretagne, France
                    </Typography>
                  </Stack>
                </Stack>
              </Stack>

              <Stack component="ul" spacing={1} sx={{ mt: 2, pl: 0, listStyle: 'none' }}>
                <Stack component="li" direction="row" spacing={1} alignItems="flex-start">
                  <Iconify icon="solar:verified-check-bold" width={18} sx={{ color: 'success.main', mt: '2px' }} />
                  <Typography variant="body2">Éducateur jeunes (catégories U15/U17)</Typography>
                </Stack>
                <Stack component="li" direction="row" spacing={1} alignItems="flex-start">
                  <Iconify icon="solar:verified-check-bold" width={18} sx={{ color: 'success.main', mt: '2px' }} />
                  <Typography variant="body2">Entraînement technique et tactique</Typography>
                </Stack>
                <Stack component="li" direction="row" spacing={1} alignItems="flex-start">
                  <Iconify icon="solar:verified-check-bold" width={18} sx={{ color: 'success.main', mt: '2px' }} />
                  <Typography variant="body2">Recrutement et intégration de nouveaux joueurs</Typography>
                </Stack>
                <Stack component="li" direction="row" spacing={1} alignItems="flex-start">
                  <Iconify icon="solar:verified-check-bold" width={18} sx={{ color: 'success.main', mt: '2px' }} />
                  <Typography variant="body2">Gestion des séances &amp; suivi scolarité</Typography>
                </Stack>
                <Stack component="li" direction="row" spacing={1} alignItems="flex-start">
                  <Iconify icon="solar:verified-check-bold" width={18} sx={{ color: 'success.main', mt: '2px' }} />
                  <Typography variant="body2">
                    Participation à l&apos;élaboration du projet sportif U15/U17
                  </Typography>
                </Stack>
              </Stack>
            </Box>

            <Divider />

            <Box>
              <Stack
                direction={{ xs: 'column', sm: 'row' }}
                spacing={1}
                alignItems={{ xs: 'flex-start', sm: 'center' }}
                justifyContent="space-between"
              >
                <Stack spacing={0.5}>
                  <Stack direction="row" spacing={1} alignItems="center">
                    <Iconify icon="solar:cup-star-bold" width={18} sx={{ color: 'success.main' }} />
                    <Typography variant="subtitle1">Brevet de Moniteur de Football (BMF)</Typography>
                  </Stack>
                  <Stack direction="row" spacing={1} alignItems="center">
                    <Iconify icon="solar:calendar-date-bold" width={18} sx={{ color: 'text.secondary' }} />
                    <Typography variant="body2" color="text.secondary">
                      Fédération Française de Football (FFF) &bull; 2020 - 2021
                    </Typography>
                  </Stack>
                </Stack>
              </Stack>

              <Stack component="ul" spacing={1} sx={{ mt: 2, pl: 0, listStyle: 'none' }}>
                <Stack component="li" direction="row" spacing={1} alignItems="flex-start">
                  <Iconify icon="solar:verified-check-bold" width={18} sx={{ color: 'success.main', mt: '2px' }} />
                  <Typography variant="body2">Formation spécifique au football des jeunes</Typography>
                </Stack>
                <Stack component="li" direction="row" spacing={1} alignItems="flex-start">
                  <Iconify icon="solar:verified-check-bold" width={18} sx={{ color: 'success.main', mt: '2px' }} />
                  <Typography variant="body2">Pédagogie et encadrement des séances</Typography>
                </Stack>
              </Stack>
            </Box>
          </Stack>
        )}

        {selectedTab === 'diplomas' && (
          <Stack spacing={1.5}>
            <Typography variant="subtitle1">Diplômes &amp; formations</Typography>
            <Typography variant="body2" color="text.secondary">
              Section en cours d&apos;intégration.
            </Typography>
          </Stack>
        )}

        {selectedTab === 'availability' && (
          <Stack spacing={1.5}>
            <Typography variant="subtitle1">Disponibilités</Typography>
            <Typography variant="body2" color="text.secondary">
              Section en cours d&apos;intégration.
            </Typography>
          </Stack>
        )}
      </Box>
    </Card>
  );

  return (
    <Grid
      container
      spacing={3}
      sx={[
        {
          flex: '1 1 auto',
          minHeight: 0,
          width: 1,
        },
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
      {...other}
    >
      <Grid
        size={{ xs: 12, md: 4 }}
        sx={{
          gap: 3,
          display: 'flex',
          flexDirection: 'column',
          height: 1,
        }}
      >
        {renderCompletionCard()}
        {renderDiplomasCard()}
      </Grid>

      <Grid
        size={{ xs: 12, md: 8 }}
        sx={{
          gap: 3,
          display: 'flex',
          flexDirection: 'column',
          flex: '1 1 auto',
          minHeight: 0,
          height: 1,
        }}
      >
        {renderExperienceCard()}
      </Grid>
    </Grid>
  );
}
