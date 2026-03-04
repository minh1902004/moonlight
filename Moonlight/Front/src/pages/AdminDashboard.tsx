/* eslint-disable */
import React, { useState } from "react";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import {
  Card,
  Grid,
  Group,
  MantineColor,
  Paper,
  Stack,
  Text,
  Title,
  useMantineTheme,
  SegmentedControl,
} from "@mantine/core";
import {
  Box,
  BuildingWarehouse,
  FileBarcode,
  Icon,
  Users,
} from "tabler-icons-react";
import {
  Bar,
  BarChart,
  Line,
  LineChart,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useQuery } from "react-query";
import FetchUtils, { ErrorMessage } from "utils/FetchUtils";
import ResourceURL from "constants/ResourceURL";
import NotifyUtils from "utils/NotifyUtils";
import { StatisticResource, StatisticResponse } from "models/Statistic";
import DateUtils from "utils/DateUtils";
import MiscUtils from "utils/MiscUtils";

const dateReducerForStatisticResources = (
  statisticResources: StatisticResource[]
) =>
  statisticResources.map((item) => ({
    date: item.label || DateUtils.isoDateToString(item.date, "DD/MM/YY"),
    total: item.total,
  }));

function AdminDashboard() {
  const theme = useMantineTheme();
  const [revenueFilter, setRevenueFilter] = useState<"day" | "month" | "year">("day");
  const { statisticResponse } = useGetStatisticApi();
  const statistic = statisticResponse as StatisticResponse;

  // const exportRevenueToExcel = () => {
  //   if (!Array.isArray(revenueData) || revenueData.length === 0) {
  //     NotifyUtils.simpleFailed("Không có dữ liệu để xuất");
  //     return;
  //   }
  
  //   const formattedData = revenueData.map((item) => ({
  //     Ngày: formatDateLabel(item.date, revenueFilter),
  //     "Doanh thu (VNĐ)": item.total,
  //   }));
  
  //   const worksheet = XLSX.utils.json_to_sheet(formattedData);
  //   const workbook = XLSX.utils.book_new();
  //   XLSX.utils.book_append_sheet(workbook, worksheet, "Doanh thu");
  
  //   const excelBuffer = XLSX.write(workbook, {
  //     bookType: "xlsx",
  //     type: "array",
  //   });
  
  //   const fileName = `DoanhThu_${dayjs().format("YYYYMMDD_HHmmss")}.xlsx`;
  //   const blob = new Blob([excelBuffer], {
  //     type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  //   });
  
  //   saveAs(blob, fileName);
  // };

  const getRevenueData = (): StatisticResource[] => {
    if (revenueFilter === "day") return statistic.revenueByDaily;
    if (revenueFilter === "month") return statistic.revenueByMonth;
    return statistic.revenueByYear;
  };

  const formatDateLabel = (label: string, mode: "day" | "month" | "year") => {
    const [part1, part2, part3] = label.split("-");

    if (mode === "day") {
      // Expecting: DD-MM-YYYY
      return `${part1}/${part2}/${part3}`;
    }

    if (mode === "month") {
      // Expecting: Tháng 6
      const monthNum = label.replace("Tháng ", "").padStart(2, "0");
      return `${monthNum}/${new Date().getFullYear()}`;
    }

    if (mode === "year") {
      return label;
    }

    return label;
  };

  return (
    <Stack mb={30}>
      <Title order={3}>Thống kê</Title>

      <Paper shadow="xs" p="md">
        <Stack>
          <Text size="lg" weight={500} color="dimmed">
            Tổng quan
          </Text>
          <Grid>
            <Grid.Col span={6}>
              <OverviewCard
                title="Tổng số khách hàng"
                number={statistic.totalCustomer}
                color="blue"
                icon={Users}
              />
            </Grid.Col>
            <Grid.Col span={6}>
              <OverviewCard
                title="Tổng số sản phẩm"
                number={statistic.totalProduct}
                color="orange"
                icon={Box}
              />
            </Grid.Col>
            <Grid.Col span={6}>
              <OverviewCard
                title="Tổng số đơn hàng"
                number={statistic.totalOrder}
                color="teal"
                icon={FileBarcode}
              />
            </Grid.Col>
            <Grid.Col span={6}>
              <OverviewCard
                title="Tổng số nhà cung cấp"
                number={statistic.totalSupplier}
                color="violet"
                icon={BuildingWarehouse}
              />
            </Grid.Col>
          </Grid>
        </Stack>
      </Paper>

      <Text size="lg" weight={500} color="dimmed" mt={20}>
        Doanh thu
      </Text>
      <SegmentedControl
        value={revenueFilter}
        onChange={(value: "day" | "month" | "year") => setRevenueFilter(value)}
        data={[
          { label: "Ngày", value: "day" },
          { label: "Tháng", value: "month" },
          { label: "Năm", value: "year" },
        ]}
        mb="md"
      />

      <BarChart
        width={1200}
        height={275}
        data={dateReducerForStatisticResources(getRevenueData())}
        margin={{ top: 10, right: 5, bottom: 0, left: -10 }}
      >
        <XAxis
          dataKey="date"
          interval={0}
          tickFormatter={(label) => formatDateLabel(label, revenueFilter)}
        />
        <YAxis
          tickFormatter={(value) =>
            value >= 1000000
              ? (value / 1000000).toFixed(0) + "M"
              : value.toLocaleString("vi-VN")
          }
          ticks={[
            0, 1000000, 5000000, 10000000, 20000000, 50000000, 100000000,
            200000000, 500000000,
          ]}
        />
        <Tooltip formatter={(value: any) => `${value.toLocaleString("vi-VN")} VNĐ`} />
        <Bar name="Số tiền" dataKey="total" fill={theme.colors.teal[5]} />
      </BarChart>

      <Text size="lg" weight={500} color="dimmed" mt={20}>
        Tổng doanh thu
      </Text>
      <Grid>
        <Grid.Col lg={6}>
          <Paper shadow="xs" p="md">
            <Text size="xl" weight={500}>
              {MiscUtils.formatPrice(statistic.totalPayment)} VNĐ
            </Text>
          </Paper>
        </Grid.Col>
      </Grid>

      {/* <Grid>
        <Grid.Col lg={6}>
          <Paper shadow="xs" p="md">
            <Stack>
              <Group position="apart">
                <Text size="lg" weight={500} color="dimmed">
                  Lượt đăng ký tài khoản
                </Text>
              </Group>
              <LineChart
                width={580}
                height={275}
                data={dateReducerForStatisticResources(statistic.statisticRegistration)}
                margin={{ top: 10, right: 5, bottom: 0, left: -10 }}
              >
                <XAxis dataKey="date" />
                <YAxis
                  tickFormatter={(value) => value.toLocaleString("vi-VN")}
                  ticks={[0, 1, 5, 10, 20, 50, 100]}
                />
                <Tooltip />
                <Line
                  name="Số lượt đăng ký"
                  type="monotone"
                  dataKey="total"
                  stroke={theme.colors.blue[5]}
                />
              </LineChart>
            </Stack>
          </Paper>
        </Grid.Col>

        <Grid.Col lg={6}>
          <Paper shadow="xs" p="md">
            <Stack>
              <Group position="apart">
                <Text size="lg" weight={500} color="dimmed">
                  Lượt đặt hàng
                </Text>
              </Group>
              <BarChart
                width={580}
                height={275}
                data={dateReducerForStatisticResources(statistic.statisticOrder)}
                margin={{ top: 10, right: 5, bottom: 0, left: -10 }}
              >
                <XAxis dataKey="date" />
                <YAxis
                  tickFormatter={(value) => value.toLocaleString("vi-VN")}
                  ticks={[0, 1, 5, 10, 20, 50, 100]}
                />
                <Tooltip />
                <Bar
                  name="Số lượt đặt hàng"
                  dataKey="total"
                  fill={theme.colors.teal[5]}
                />
              </BarChart>
            </Stack>
          </Paper>
        </Grid.Col>
      </Grid> */}
    </Stack>
  );
}

interface OverviewCardProps {
  title: string;
  number: number;
  color: MantineColor;
  icon: Icon;
}

function OverviewCard({ title, number, color, icon }: OverviewCardProps) {
  const theme = useMantineTheme();
  const Icon = icon;

  return (
    <Card
      sx={{
        backgroundColor:
          theme.colors[color][theme.colorScheme === "dark" ? 9 : 1],
        color: theme.colorScheme === "dark" ? theme.white : theme.black,
      }}
    >
      <Group>
        <Icon size={40} strokeWidth={1.25} />
        <Stack spacing={2.5}>
          <Text>{title}</Text>
          <Text size="xl" weight={500}>
            {number}
          </Text>
        </Stack>
      </Group>
    </Card>
  );
}

const defaultStatisticResponse: StatisticResponse = {
  totalCustomer: 0,
  totalProduct: 0,
  totalOrder: 0,
  totalWaybill: 0,
  totalReview: 0,
  totalActivePromotion: 0,
  totalSupplier: 0,
  totalBrand: 0,
  totalPayment: 0,
  statisticRegistration: [],
  statisticOrder: [],
  statisticReview: [],
  statisticWaybill: [],
  revenueByMonth: [],
  revenueByDaily: [],
  revenueByYear: [],
};

function useGetStatisticApi() {
  const {
    data: statisticResponse,
    isLoading: isLoadingStatisticResponse,
    isError: isErrorStatisticResponse,
  } = useQuery<StatisticResponse, ErrorMessage>(
    ["api", "stats", "getStatistic"],
    () => FetchUtils.get(ResourceURL.STATISTIC),
    {
      onError: () => NotifyUtils.simpleFailed("Lấy dữ liệu không thành công"),
      keepPreviousData: true,
      initialData: defaultStatisticResponse,
    }
  );

  return {
    statisticResponse,
    isLoadingStatisticResponse,
    isErrorStatisticResponse,
  };
}

export default AdminDashboard;
