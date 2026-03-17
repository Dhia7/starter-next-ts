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
          height: '100%',
          minHeight: 'unset',
          position: 'relative',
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
          pt: { xs: 6, md: 3 },
          position: 'relative',
          flexDirection: { xs: 'column', md: 'row' },
          width: 1,
          px: { xs: 2, md: 3 },
          py: { xs: 2, md: 2.5 },
          mx: { xs: 2, md: 0 },
          borderRadius: 2,
          bgcolor: theme.vars.palette.grey[200],
          color: theme.vars.palette.text.primary,
          '& .minimal__iconify__root': { color: theme.vars.palette.text.secondary },
        })}
      >
        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, alignItems: 'center' }}>
          <Avatar
            alt={name}
            src={avatarUrl}
            variant="rounded"
            sx={[
              (theme) => ({
                mx: 'auto',
                width: { xs: 64, md: 128 },
                height: { xs: 64, md: 128 },
                border: `solid 2px ${theme.vars.palette.common.white}`,
                marginLeft: 5,
              }),
            ]}
          >
            {name?.charAt(0).toUpperCase()}
          </Avatar>

          <ListItemText
            primary={name}
            secondary={
              <Stack spacing={0.5} sx={{ mt: 0.1 }}>
                {!!school && (
                  <Stack direction="row" spacing={0.75} alignItems="center">
                    <Iconify icon="solar:notebook-bold-duotone" />
                    <Box component="span">{school}</Box>
                  </Stack>
                )}

                {!!country && (
                  <Stack direction="row" spacing={0.75} alignItems="center">
                    <Iconify icon="solar:home-2-outline" />
                    <Box component="span">{country}</Box>
                  </Stack>
                )}

                {!!role && (
                  <Stack direction="row" spacing={0.75} alignItems="center">
                    <Iconify icon="solar:suitcase-tag-bold" />
                    <Box component="span">{role}</Box>
                  </Stack>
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
          size="medium"
          startIcon={<Iconify icon="solar:pen-bold" />}
          sx={(theme) => ({
            mt: { xs: 2, md: 0 },
            alignSelf: { xs: 'center', md: 'center' },
            ml: { xs: 0, md: 'auto' },
            px: 4,
            marginRight: 10,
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
