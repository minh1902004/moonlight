/* eslint-disable */
import {
  Badge,
  Button,
  Center,
  Box,
  Container,
  createStyles,
  Group,
  Indicator,
  Menu,
  Popover,
  Stack,
  Text,
  TextInput,
  Tooltip,
  UnstyledButton,
  useMantineTheme,
} from "@mantine/core";
import React, { useEffect, useRef, useState } from "react";
import { ElectroLogo } from "components";
import {
  Alarm,
  Award,
  Bell,
  FileBarcode,
  Fingerprint,
  Heart,
  List,
  Login,
  Logout,
  MessageCircle,
  Search,
  Settings,
  ShoppingCart,
  Star,
  User,
  UserCircle,
} from "tabler-icons-react";
import { Link, useNavigate } from "react-router-dom";
import CategoryMenu from "components/ClientHeader/CategoryMenu";
import { useElementSize } from "@mantine/hooks";
import useAuthStore from "stores/use-auth-store";
import NotifyUtils from "utils/NotifyUtils";
import { useQuery } from "react-query";
import FetchUtils, { ErrorMessage } from "utils/FetchUtils";
import ResourceURL from "constants/ResourceURL";
import {
  EventInitiationResponse,
  NotificationResponse,
} from "models/Notification";
import MiscUtils from "utils/MiscUtils";
import useClientSiteStore from "stores/use-client-site-store";

const useStyles = createStyles((theme) => ({
  header: {
    boxShadow: theme.shadows.sm,
    borderBottom: `1px solid ${
      theme.colorScheme === "dark" ? theme.colors.dark[5] : theme.colors.gray[2]
    }`,
    marginBottom: theme.spacing.md * 2,
    backgroundColor:
      theme.colorScheme === "dark" ? theme.colors.dark[8] : theme.white,
    position: "sticky",
    top: 0,
    zIndex: 10,
    gap: "0px",
    flexDirection: "row",
  },

  iconGroup: {
    backgroundColor:
      theme.colorScheme === "dark"
        ? theme.colors.dark[6]
        : theme.colors.gray[0],
    borderRadius: theme.radius.md,

    "&:hover": {
      backgroundColor:
        theme.colorScheme === "dark"
          ? theme.colors.dark[5]
          : theme.colors.gray[2],
      "~logo": {
        animation: "fadeByFocus 0.5s ease-in-out forward",
      },
    },

    "&:active": {
      color: theme.white,
      backgroundColor:
        theme.colorScheme === "dark"
          ? theme.colors.blue[8]
          : theme.colors.blue[6],
    },
  },

  logo: {
    position: "absolute",
    zIndex: 1,
    marginLeft: "calc(50% - 60px)",
  },
  group: {
    gap: "0px",
  },
}));

function ClientHeader() {
  const theme = useMantineTheme();
  const { classes } = useStyles();

  const [openedCategoryMenu, setOpenedCategoryMenu] = useState(false);

  const { ref: refHeaderStack, width: widthHeaderStack } = useElementSize();

  const { user, resetAuthState, currentTotalCartItems } = useAuthStore();

  // Search state & function
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  useNotificationEvents();

  const { newNotifications } = useClientSiteStore();

  const [disabledNotificationIndicator, setDisabledNotificationIndicator] =
    useState(true);

  useEffect(() => {
    if (newNotifications.length > 0) {
      setDisabledNotificationIndicator(false);
    }
  }, [newNotifications.length]);

  const handleSearchInput = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter" && search.trim() !== "") {
      navigate("/search?q=" + search.trim());
    }
  };

  const handleSignoutMenu = () => {
    if (user) {
      resetAuthState();
      NotifyUtils.simpleSuccess("Đăng xuất thành công");
    }
  };

  const handleNotificationButton = () => {
    if (user) {
      setDisabledNotificationIndicator(true);
      navigate("/user/notification");
    } else {
      NotifyUtils.simple("Vui lòng đăng nhập để sử dụng chức năng");
    }
  };

  return (
    <header
      className={classes.header}
      style={{ backgroundColor: "#00927c" /* màu xanh dương */ }}
    >
      <Container size="xl">
        <Stack spacing={0} ref={refHeaderStack}>
          {/* Dòng trên: logo, danh mục, tìm kiếm, icon */}
          <Group
            position="apart"
            py={theme.spacing.md}
            className={classes.group}
          >
            {/* Bên trái: Logo và Danh mục */}
            <Group className="" spacing="md">
              <Link
                to="/"
                //  className={classes.logo}
              >
                <img
                  style={{ width: 180, height: 73 }}
                  src="/imgs/logo.png"
                  alt=""
                />
              </Link>

              <Popover
                opened={openedCategoryMenu}
                onClose={() => setOpenedCategoryMenu(false)}
                width={widthHeaderStack}
                position="bottom"
                placement="start"
                radius="md"
                shadow="md"
                withinPortal
                styles={{
                  popover: {
                    overflowY: "auto",
                    maxWidth: "250px", // giới hạn chiều rộng của popover
                    background: "#ffffff",
                  },
                }}
                target={
                  <div
                    onMouseEnter={() => setOpenedCategoryMenu(true)}
                    onMouseLeave={() => setOpenedCategoryMenu(false)}
                  >
                    <Button leftIcon={<List size={16} />} radius="md">
                      Danh mục sản phẩm
                    </Button>
                  </div>
                }
              >
                <div
                  onMouseEnter={() => setOpenedCategoryMenu(true)}
                  onMouseLeave={() => setOpenedCategoryMenu(false)}
                >
                  <CategoryMenu setOpenedCategoryMenu={setOpenedCategoryMenu} />
                </div>
              </Popover>
              {/* <Popover
                opened={openedCategoryMenu}
                onClose={() => setOpenedCategoryMenu(false)}
                width={widthHeaderStack}
                position="bottom"
                placement="start"
                radius="md"
                shadow="md"
                withinPortal
                styles={{
                  popover: {
                    maxHeight: "calc(100vh - 60px)", // ví dụ giới hạn chiều cao không vượt quá viewport - header (60px giả định chiều cao header)
                    overflowY: "auto",
                    maxWidth: "200px", // giới hạn chiều rộng của popover
                  },
                }}
                target={
                  <div
                    onMouseEnter={() => setOpenedCategoryMenu(true)}
                    onMouseLeave={() => setOpenedCategoryMenu(false)}
                  >
                    <Button leftIcon={<List size={16} />} radius="md">
                      Danh mục sản phẩm
                    </Button>
                  </div>
                }
              >
                <div
                  onMouseEnter={() => setOpenedCategoryMenu(true)}
                  onMouseLeave={() => setOpenedCategoryMenu(false)}
                >
                  <CategoryMenu setOpenedCategoryMenu={setOpenedCategoryMenu} />
                </div>
              </Popover> */}
            </Group>

            {/* Giữa: Tìm kiếm */}
            <TextInput
              placeholder="Bạn tìm gì..."
              variant="filled"
              size="md"
              radius="md"
              icon={<Search size={16} />}
              sx={{ width: 500 }}
              value={search}
              onChange={(event) => setSearch(event.currentTarget.value)}
              onKeyDown={handleSearchInput}
            />

            {/* Bên phải: Giỏ hàng, Thông báo, Tài khoản */}
            <Group spacing="xs">
              {user && (
                <Tooltip label="Giỏ hàng" position="bottom">
                  <UnstyledButton component={Link} to="/cart">
                    <Group
                      spacing="xs"
                      px={theme.spacing.sm}
                      py={theme.spacing.xs}
                      className={classes.iconGroup}
                    >
                      <ShoppingCart strokeWidth={1} />
                      <Text weight={500} size="sm">
                        {currentTotalCartItems}
                      </Text>
                    </Group>
                  </UnstyledButton>
                </Tooltip>
              )}

              {/* <Tooltip label="Thông báo" position="bottom">
                <UnstyledButton onClick={handleNotificationButton}>
                  <Indicator
                    size={14}
                    color="pink"
                    withBorder
                    disabled={disabledNotificationIndicator}
                  >
                    <Group
                      spacing="xs"
                      px={theme.spacing.sm}
                      py={theme.spacing.xs}
                      className={classes.iconGroup}
                    >
                      <Bell strokeWidth={1} />
                    </Group>
                  </Indicator>
                </UnstyledButton>
              </Tooltip> */}

              <Menu
                placement="end"
                control={
                  <Tooltip label="Tài khoản" position="bottom">
                    <UnstyledButton>
                      <Group
                        spacing="xs"
                        px={theme.spacing.sm}
                        py={theme.spacing.xs}
                        className={classes.iconGroup}
                        sx={{
                          color: user
                            ? theme.colors.blue[
                                theme.colorScheme === "dark" ? 4 : 7
                              ]
                            : "inherit",
                        }}
                      >
                        <UserCircle strokeWidth={1} />
                      </Group>
                    </UnstyledButton>
                  </Tooltip>
                }
              >
                {user ? (
                  <>
                    <Menu.Item
                      icon={<User size={14} />}
                      component={Link}
                      to="/user"
                    >
                      Tài khoản
                    </Menu.Item>
                    <Menu.Item
                      icon={<Settings size={14} />}
                      component={Link}
                      to="/user/setting"
                    >
                      Cài đặt
                    </Menu.Item>
                    <Menu.Item
                      icon={<Star size={14} />}
                      component={Link}
                      to="/user/review"
                    >
                      Đánh giá sản phẩm
                    </Menu.Item>
                    {/* <Menu.Item
                      icon={<Heart size={14} />}
                      component={Link}
                      to="/user/wishlist"
                    >
                      Sản phẩm yêu thích
                    </Menu.Item> */}
                    {/* <Menu.Item
                      icon={<Award size={14} />}
                      component={Link}
                      to="/user/reward"
                    >
                      Điểm thưởng
                    </Menu.Item> */}
                    <Menu.Item
                      icon={<MessageCircle size={14} />}
                      component={Link}
                      to="/user/chat"
                    >
                      Yêu cầu tư vấn
                    </Menu.Item>
                    <Menu.Item
                      color="pink"
                      icon={<Logout size={14} />}
                      onClick={handleSignoutMenu}
                    >
                      Đăng xuất
                    </Menu.Item>
                  </>
                ) : (
                  <>
                    <Menu.Item
                      icon={<Login size={14} />}
                      component={Link}
                      to="/signin"
                    >
                      Đăng nhập
                    </Menu.Item>
                    <Menu.Item
                      icon={<Fingerprint size={14} />}
                      component={Link}
                      to="/signup"
                    >
                      Đăng ký
                    </Menu.Item>
                  </>
                )}
              </Menu>
            </Group>
          </Group>

          {/* Dòng dưới nếu bạn muốn thêm nội dung sau này */}
          {/* <Group position="apart" mb="md">
        ...
      </Group> */}
        </Stack>
      </Container>
    </header>
  );
}

function useNotificationEvents() {
  const { user } = useAuthStore();

  const eventSourceRef = useRef<EventSource | null>(null);

  const { pushNewNotification } = useClientSiteStore();

  useQuery<EventInitiationResponse, ErrorMessage>(
    ["client-api", "notifications/init-events", "initNotificationEvents"],
    () => FetchUtils.getWithToken(ResourceURL.CLIENT_NOTIFICATION_INIT_EVENTS),
    {
      onSuccess: (response) => {
        const eventSource = new EventSource(
          `${ResourceURL.CLIENT_NOTIFICATION_EVENTS}?eventSourceUuid=${response.eventSourceUuid}`
        );

        eventSource.onopen = () =>
          MiscUtils.console.log("Opening EventSource of Notifications...");

        eventSource.onerror = () =>
          MiscUtils.console.error(
            "Encountered error with Notifications EventSource!"
          );

        eventSource.onmessage = (event) => {
          const notificationResponse = JSON.parse(
            event.data
          ) as NotificationResponse;
          pushNewNotification(notificationResponse);
        };

        eventSourceRef.current = eventSource;
      },
      onError: () => NotifyUtils.simpleFailed("Lấy dữ liệu không thành công"),
      refetchOnWindowFocus: false,
      keepPreviousData: true,
      enabled: !!user,
    }
  );

  useEffect(() => () => eventSourceRef.current?.close(), []);
}

export default React.memo(ClientHeader);
