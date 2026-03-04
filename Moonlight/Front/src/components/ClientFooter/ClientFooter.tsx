/* eslint-disable */

import React from "react";
import {
  ActionIcon,
  Box,
  Container,
  Grid,
  Group,
  Stack,
  Text,
  Title,
  useMantineColorScheme,
  useMantineTheme,
  createStyles,
  Divider,
} from "@mantine/core";
import { BrandFacebook, BrandTiktok } from "tabler-icons-react";

const useStyles = createStyles((theme) => ({
  footer: {
    backgroundColor:
      theme.colorScheme === "dark" ? theme.colors.dark[6] : theme.white,
    paddingTop: theme.spacing.xl * 2,
    paddingBottom: theme.spacing.xl * 2,
    borderTop: `1px solid ${
      theme.colorScheme === "dark" ? theme.colors.dark[4] : theme.colors.gray[2]
    }`,
    marginTop: theme.spacing.xl * 2,
  },
  logo: {
    width: 200,
    height: 50,
    objectFit: "contain",
  },
  social: {
    marginTop: theme.spacing.md,
  },
  map: {
    width: "100%",
    height: 300,
    border: 0,
  },
  bottom: {
    marginTop: theme.spacing.xl,
    paddingTop: theme.spacing.md,
    borderTop: `1px solid ${
      theme.colorScheme === "dark" ? theme.colors.dark[4] : theme.colors.gray[2]
    }`,
    textAlign: "center",
  },
}));

export default function ClientFooter() {
  const theme = useMantineTheme();
  const { classes } = useStyles();
  const { colorScheme } = useMantineColorScheme();

  return (
    <>
      <footer className={classes.footer}>
        <Container size="lg">
          <Grid gutter="xl">
            {/* Giới thiệu */}
            <Grid.Col md={4} sm={12}>
              <img
                src="/imgs/logo.png"
                alt="Moon Light Logo"
                className={classes.logo}
              />
              <Text size="sm" mt="md" color="dimmed">
                Cửa hàng đèn nội thất Moon Light được thành lập vào năm 2025,
                chuyên cung cấp đèn trang trí, đèn LED, đèn năng lượng mặt trời,
                đèn chiếu sáng công nghiệp và dân dụng.
              </Text>
              <Group spacing="xs" className={classes.social}>
                <a
                  href="https://www.facebook.com/profile.php?id=61577121831452"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ActionIcon size="lg" variant="light" color="blue">
                    <BrandFacebook size={20} />
                  </ActionIcon>
                </a>
              </Group>
            </Grid.Col>

            {/* Thông tin liên hệ */}
            <Grid.Col md={4} sm={6}>
              <Title order={5} mb="sm">
                Liên hệ
              </Title>
              <Stack spacing="xs">
                <Text size="sm">
                  <strong>SĐT:</strong> 0858.42.22.03
                </Text>
                <Text size="sm">
                  <strong>Email:</strong> moonlightvietnam@gmail.com
                </Text>
                <Text size="sm">
                  <strong>Địa chỉ:</strong> 328 Trần Hưng Đạo, Ninh Khánh, Ninh Bình, Việt Nam
                </Text>
              </Stack>
            </Grid.Col>

            {/* Bản đồ */}
            <Grid.Col md={4} sm={6}>
              <Title order={5} mb="sm">
                Bản đồ
              </Title>
              <iframe
                className={classes.map}
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d661.5890756736326!2d105.96100522608519!3d20.27902352621312!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x313679e77d78ac99%3A0xd807f2120ad210a6!2zMzI4IFRy4bqnbiBIxrBuZyDEkOG6oW8sIE5pbmggS2jDoW5oLCBOaW5oIELDrG5oLCBWaeG7h3QgTmFt!5e0!3m2!1svi!2s!4v1749180200893!5m2!1svi!2s"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </Grid.Col>
          </Grid>

          {/* Footer cuối */}
          <div className={classes.bottom}>
            <Text size="sm" color="dimmed">
              © {new Date().getFullYear()} Moon Light | Thiết kế và phát triển
              bởi Vũ Thanh Nam
            </Text>
          </div>
        </Container>
      </footer>
    </>
  );
}
