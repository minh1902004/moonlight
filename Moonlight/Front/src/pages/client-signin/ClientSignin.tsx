/* eslint-disable */
import React, { useEffect, useState } from "react";
import {
  Alert,
  Anchor,
  Box,
  Button,
  Card,
  Container,
  createStyles,
  PasswordInput,
  Text,
  TextInput,
  Title,
  Transition,
} from "@mantine/core";
import { Link, useNavigate } from "react-router-dom";
import useTitle from "hooks/use-title";
import { z } from "zod";
import MessageUtils from "utils/MessageUtils";
import { useForm, zodResolver } from "@mantine/form";
import { JwtResponse, LoginRequest } from "models/Authentication";
import { useMutation } from "react-query";
import FetchUtils, { ErrorMessage } from "utils/FetchUtils";
import ResourceURL from "constants/ResourceURL";
import NotifyUtils from "utils/NotifyUtils";
import useAuthStore from "stores/use-auth-store";
import { UserResponse } from "models/User";
import { AlertCircle } from "tabler-icons-react";
import { ClientCartResponse, Empty } from "types";

const useStyles = createStyles((theme) => ({
  wrapper: {
    minHeight: 600,
    backgroundSize: "cover",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    // backgroundImage:
    //   "url(https://scontent-hkg4-2.xx.fbcdn.net/v/t39.30808-6/361637949_2483078045177273_2569166363020957394_n.jpg?_nc_cat=111&ccb=1-7&_nc_sid=6ee11a&_nc_eui2=AeHIDBcYg-g9iUSksn8ficzKGyZzyKUN1_obJnPIpQ3X-i6WOKFIkgM4AsfvkULnhsTfcfeeVi-MVSUt0Y45aABl&_nc_ohc=Ngvk1pe5UBYQ7kNvwGOLQ1_&_nc_oc=AdmzUlOW6E0PIVW2HR6fMmc1grujBXgyVefR17u9YIHcuCbiYaFxbD1U3_m6c1zgkP_qhnmlkT3FUWKWFEZLQzrV&_nc_zt=23&_nc_ht=scontent-hkg4-2.xx&_nc_gid=1m3ofjSMHnJIiUpjv4epgQ&oh=00_AfKPVJJmGIKuqcL1EnTIaNbk1-w_jnjiwVpcELbbE_5MMw&oe=683377C4)",
    // backgroundPosition: "bottom",

    // [theme.fn.smallerThan("sm")]: {
    //   backgroundImage: "unset",
    // },
  },
  centeredLogo: {
    display: "block",
    margin: "0 auto 24px",
    width: "300px",
    height: "auto",
  },

  form: {
    borderRight: `1px solid ${
      theme.colorScheme === "dark" ? theme.colors.dark[7] : theme.colors.gray[3]
    }`,
    borderLeft: `1px solid ${
      theme.colorScheme === "dark" ? theme.colors.dark[7] : theme.colors.gray[3]
    }`,
    borderTop: `1px solid ${
      theme.colorScheme === "dark" ? theme.colors.dark[7] : theme.colors.gray[3]
    }`,
    borderBottom: `1px solid ${
      theme.colorScheme === "dark" ? theme.colors.dark[7] : theme.colors.gray[3]
    }`,
    minHeight: 500,
    width: 400,
    paddingTop: 80,

    [theme.fn.smallerThan("sm")]: {
      maxWidth: "100%",
      borderRight: "none",
    },
  },
}));

const initialFormValues = {
  username: "",
  password: "",
};

const formSchema = z.object({
  username: z
    .string({ invalid_type_error: "Vui lòng không bỏ trống" })
    .min(2, MessageUtils.min("Tên tài khoản", 2)),
  password: z
    .string({ invalid_type_error: "Vui lòng không bỏ trống" })
    .min(1, MessageUtils.min("Mật khẩu", 1)),
});

function ClientSignin() {
  const { classes } = useStyles();

  useTitle();

  const {
    user,
    updateJwtToken,
    updateUser,
    resetAuthState,
    updateCurrentCartId,
    updateCurrentTotalCartItems,
  } = useAuthStore();

  const [counter, setCounter] = useState(1);
  const [openedAlert, setOpenedAlert] = useState(false);

  const navigate = useNavigate();

  const form = useForm({
    initialValues: initialFormValues,
    schema: zodResolver(formSchema),
  });

  const loginApi = useMutation<JwtResponse, ErrorMessage, LoginRequest>(
    (requestBody) => FetchUtils.post(ResourceURL.LOGIN, requestBody)
  );

  const userInfoApi = useMutation<UserResponse, ErrorMessage>((_) =>
    FetchUtils.getWithToken(ResourceURL.CLIENT_USER_INFO)
  );

  const cartApi = useMutation<ClientCartResponse | Empty, ErrorMessage>((_) =>
    FetchUtils.getWithToken(ResourceURL.CLIENT_CART)
  );

  useEffect(() => {
    if (openedAlert && user && counter > 0) {
      setTimeout(() => setCounter(counter - 1), 1000);
    }

    if (counter === 0) {
      navigate("/");
    }
  }, [counter, navigate, openedAlert, user]);

  const handleFormSubmit = form.onSubmit(async (formValues) => {
    if (!user) {
      const loginRequest: LoginRequest = {
        username: formValues.username,
        password: formValues.password,
      };

      try {
        const jwtResponse = await loginApi.mutateAsync(loginRequest);
        updateJwtToken(jwtResponse.token);

        const userResponse = await userInfoApi.mutateAsync();
        updateUser(userResponse);

        const cartResponse = await cartApi.mutateAsync();
        // Reference: https://stackoverflow.com/a/136411
        if (Object.hasOwn(cartResponse, "cartId")) {
          updateCurrentCartId(cartResponse.cartId);
          updateCurrentTotalCartItems(cartResponse.cartItems.length);
        } else {
          updateCurrentCartId(null);
          updateCurrentTotalCartItems(0);
        }

        NotifyUtils.simpleSuccess("Đăng nhập thành công");
        setOpenedAlert(true);
      } catch (e) {
        resetAuthState();
        NotifyUtils.simpleFailed("Đăng nhập thất bại");
      }
    }
  });

  return (
    <main>
      <Container size="xl">
        <Transition
          mounted={openedAlert}
          transition="fade"
          duration={500}
          timingFunction="ease"
        >
          {(styles) => (
            <Alert
              style={styles}
              icon={<AlertCircle size={16} />}
              title="Bạn đã đăng nhập thành công!"
              color="teal"
              radius="md"
              mb="xl"
            >
              Trở về trang chủ trong vòng {counter} giây...
            </Alert>
          )}
        </Transition>
        <Card className={classes.wrapper} radius="md" shadow="sm" p={0}>
          <Card className={classes.form} radius={0} p={30}>
            <img
              className={classes.centeredLogo}
              style={{ width: "150px", height: "auto" }}
              src="/imgs/logo.png"
              alt=""
            />
            <form onSubmit={handleFormSubmit}>
              <TextInput
                required
                radius="md"
                label="Tên tài khoản"
                placeholder="Nhập tên tài khoản của bạn"
                size="md"
                disabled={!!user}
                {...form.getInputProps("username")}
              />
              <PasswordInput
                required
                label="Mật khẩu"
                radius="md"
                placeholder="Nhập mật khẩu của bạn"
                mt="md"
                size="md"
                disabled={!!user}
                {...form.getInputProps("password")}
              />
              <Box mt={5}>
                <Anchor component={Link} to="/forgot" size="sm">
                  Quên mật khẩu?
                </Anchor>
              </Box>
              {/* TODO: Hoàn chỉnh checkbox */}
              {/*<Checkbox*/}
              {/*  label="Giữ trạng thái đăng nhập"*/}
              {/*  mt="xl"*/}
              {/*  size="md"*/}
              {/*  disabled={!!user}*/}
              {/*/>*/}
              <Button
                type="submit"
                fullWidth
                mt="xl"
                size="md"
                disabled={!!user}
                radius="md"
              >
                Đăng nhập
              </Button>
            </form>

            <Text align="center" mt="md">
              Không có tài khoản?{" "}
              <Anchor component={Link} to="/signup" weight={700}>
                Đăng ký ngay
              </Anchor>
            </Text>
          </Card>
        </Card>
      </Container>
    </main>
  );
}

export default ClientSignin;
