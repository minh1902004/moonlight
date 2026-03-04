/* eslint-disable */
import React from "react";

import {
  Box,
  createStyles,
  Grid,
  Group,
  Stack,
  Text,
  useMantineTheme,
  Container,
} from "@mantine/core";
import { Car, HeartHandshake, Stars } from "tabler-icons-react";
import { ClientCarousel } from "components";

const useStyles = createStyles((theme) => ({
  rightBanner: {
    flexWrap: "unset",
    backgroundColor:
      theme.colorScheme === "dark"
        ? theme.colors.dark[4]
        : theme.colors.gray[1],
    borderRadius: theme.radius.md,
  },
}));

function ClientHomeBanner() {
  const theme = useMantineTheme();
  const { classes } = useStyles();

  return (
    <Container size="xl" px="md">
      <ClientCarousel>
        <Box>
          <img
            src="https://denhiendai.vn/wp-content/uploads/2024/03/tron-bo-kip-chon-lua-den-tran-phong-khach-dep-me-hon-1.jpg"
            alt="Description of image 1"
            style={{
              height: 400,
              width: "100%",
              objectFit: "cover",
              borderRadius: 8,
            }}
          />
        </Box>
        <Box>
          <img
            src="https://cdn.ledvietjsc.vn/media/slider/banner-den-trang-tri.jpg"
            alt="Description of image 2"
            style={{
              height: 400,
              width: "100%",
              objectFit: "cover",
              borderRadius: 8,
            }}
          />
        </Box>
        <Box>
          <img
            src="https://tongkhodenled.vn/image/catalog/slide_footer/pendant_banner_1048x%20(1).jpg"
            alt="Description of image 3"
            style={{
              height: 400,
              width: "100%",
              objectFit: "cover",
              borderRadius: 8,
            }}
          />
        </Box>
        <Box>
          <img
            src="https://bizweb.dktcdn.net/100/184/085/themes/782566/assets/cate-image-1.jpg?1646736472339"
            alt="Description of image 4"
            style={{
              height: 400,
              width: "100%",
              objectFit: "cover",
              borderRadius: 8,
            }}
          />
        </Box>
      </ClientCarousel>
    </Container>
  );
}

export default ClientHomeBanner;
{
  /* <Grid.Col md={5} lg={4}>
        <Stack>
          <Group py='sm' px='md' className={classes.rightBanner}>
            <Car size={65} strokeWidth={1} />
            <Stack spacing={theme.spacing.xs / 4}>
              <Text size='md' weight={500}>
                Miễn phí vận chuyển
              </Text>
              <Text size='sm'>
                100% đơn hàng đều được miễn phí vận chuyển khi thanh toán trước.
              </Text>
            </Stack>
          </Group>
          <Group py='sm' px='md' className={classes.rightBanner}>
            <Stars size={65} strokeWidth={1} />
            <Stack spacing={theme.spacing.xs / 4}>
              <Text size='md' weight={500}>
                Bảo hành tận tâm
              </Text>
              <Text size='sm'>
                Bất kể giấy tờ thế nào, công ty luôn cam kết sẽ hỗ trợ khách
                hàng tới cùng.
              </Text>
            </Stack>
          </Group>
          <Group py='sm' px='md' className={classes.rightBanner}>
            <HeartHandshake size={65} strokeWidth={1} />
            <Stack spacing={theme.spacing.xs / 4}>
              <Text size='md' weight={500}>
                Đổi trả 1-1 hoặc hoàn tiền
              </Text>
              <Text size='sm'>
                Nếu phát sinh lỗi hoặc bạn cảm thấy sản phẩm chưa đáp ứng được
                nhu cầu.
              </Text>
            </Stack>
          </Group>
        </Stack>
      </Grid.Col> */
}
