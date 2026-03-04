import React from 'react';
// import { useMantineTheme } from '@mantine/core';

interface ElectroLogoProps {
  width?: number;
}

function ElectroLogo({ width = 60 }: ElectroLogoProps) {
  const imageUrl =
    'https://scontent-hkg4-2.xx.fbcdn.net/v/t39.30808-6/361637949_2483078045177273_2569166363020957394_n.jpg?_nc_cat=111&ccb=1-7&_nc_sid=6ee11a&_nc_eui2=AeHIDBcYg-g9iUSksn8ficzKGyZzyKUN1_obJnPIpQ3X-i6WOKFIkgM4AsfvkULnhsTfcfeeVi-MVSUt0Y45aABl&_nc_ohc=Ngvk1pe5UBYQ7kNvwGGLEi0&_nc_oc=Adm2qveOktkmdrbZp9GQxU47Zi0YVtGiSWYSuWTOjWhtOcIZjfw7xIvjOy9A8CevtdOWLaUeYtMRc6RLtpJQkp6q&_nc_zt=23&_nc_ht=scontent-hkg4-2.xx&_nc_gid=6o0UZvCa2ox7rVGVWHglKQ&oh=00_AfIqHGf0_D5oHUKPpS_idnkkGLzGjBluKxNIhF4uydoyZw&oe=68325E84';

  return <img src={imageUrl} width={width} alt='Logo' style={{ marginTop: '50px' }} />;
}

export default ElectroLogo;
