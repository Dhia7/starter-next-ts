import type { BoxProps } from '@mui/material/Box';
import type { IUserProfileCover } from 'src/types/user';

import { varAlpha } from 'minimal-shared/utils';

import Box from '@mui/material/Box';
import Avatar from '@mui/material/Avatar';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import ListItemText from '@mui/material/ListItemText';

import { Iconify } from 'src/components/iconify';

// ----------------------------------------------------------------------

export function ProfileCover({
  sx,
  name,
  role,
  country,
  school,
  coverUrl,
  avatarUrl,
  ...other
}: BoxProps & IUserProfileCover) {
  return (
    <Box
      sx={[
        (theme) => ({
          backgroundImage: 'none',
          bgcolor: theme.vars.palette.background.default,
          position: 'relative',
          width: 1,
          height: 1,
        }),
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
      {...other}
    >
      <Box
        sx={(theme) => ({
          display: 'flex',
          alignItems: 'center',
          justifyContent: { xs: 'center', md: 'flex-start' },
          left: { md: 24 },
          bottom: { md: 8 },
          zIndex: { md: 10 },
          pt: { xs: 6, md: 0 },
          position: { md: 'absolute' },
          flexDirection: { xs: 'column', md: 'row' },
          width: 1,
          px: { xs: 2, md: 3 },
          py: { xs: 2, md: 2.5 },
          mx: { xs: 2, md: 0 },
          borderRadius: 2,
          bgcolor: theme.vars.palette.grey[200],
          border: `1px solid ${theme.vars.palette.divider}`,
          color: theme.vars.palette.text.primary,
          '& .minimal__iconify__root': { color: theme.vars.palette.text.secondary },
        })}
      >
        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, alignItems: 'center' }}>
          <Avatar
            alt={name}
            src={avatarUrl}
            sx={[
              (theme) => ({
                mx: 'auto',
                width: { xs: 64, md: 128 },
                height: { xs: 64, md: 128 },
                border: `solid 2px ${theme.vars.palette.common.white}`,
              }),
            ]}
          >
            {name?.charAt(0).toUpperCase()}
          </Avatar>

          <ListItemText
            primary={name}
            secondary={
              <Stack spacing={0.5} sx={{ mt: 0.5 }}>
                {!!role && <Box component="span">{role}</Box>}
                {(!!country || !!school) && (
                  <Box component="span">
                    {!!country && (
                      <Box component="span" sx={{ mr: 1 }}>
                        Live at&nbsp;{country}
                      </Box>
                    )}
                    {!!school && <Box component="span">Studied at&nbsp;{school}</Box>}
                  </Box>
                )}
              </Stack>
            }
            slotProps={{
              primary: { sx: { typography: 'h4', color: 'common.black' } },
              secondary: {
                sx: { opacity: 1, color: 'text.secondary' },
              },
            }}
            sx={{ mt: { xs: 4, md: 3 }, ml: { md: 3 }, textAlign: { xs: 'center', md: 'unset' } }}
          />
        </Box>

        <Button
          variant="contained"
          size="large"
          startIcon={<Iconify icon="solar:pen-bold" />}
          sx={(theme) => ({
            mt: { xs: 2, md: 0 },
            alignSelf: { xs: 'center', md: 'center' },
            ml: { xs: 0, md: 'auto' },
            bgcolor: theme.vars.palette.common.white,
            color: theme.vars.palette.text.primary,
            '&:hover': { bgcolor: theme.vars.palette.grey[100] },
          })}
        >
          Éditer
        </Button>
      </Box>
    </Box>
  );
}
