/* eslint-disable */
import React from "react";
import {
  Card,
  Grid,
  Group,
  Stack,
  Text,
  Title,
  useMantineTheme,
} from "@mantine/core";
import { Link } from "react-router-dom";

// Import ảnh từ thư mục src
import img1 from "./imgs/img1.jpg";
import img2 from "./imgs/img2.jpg";
import img3 from "./imgs/img3.jpg";
import img4 from "./imgs/img4.jpg";

function ClientHomeFeaturedCategories() {
  const theme = useMantineTheme();

  // Mảng hardcoded danh mục
  const featuredCategories = [
    {
      name: "Đèn chùm",
      slug: "den-chum",
      img: img1,
    },
    {
      name: "Đèn trần",
      slug: "den-tran",
      img: img2,
    },
    {
      name: "Đèn LED",
      slug: "den-led",
      img: img3,
    },
    {
      name: "Đèn bàn",
      slug: "den-ban",
      img: img4,
    },
  ];

  return (
    <Stack>
      <Group position="apart">
        <Title order={2}>
          <Text color="#14372fe4" inherit>
            Danh mục nổi bật
          </Text>
        </Title>
      </Group>
      <Grid>
        {featuredCategories.map((category) => (
          <Grid.Col key={category.slug} span={6} sm={4} md={3}>
            <Card
              radius="md"
              shadow="sm"
              p="lg"
              component={Link}
              to={`/category/${category.slug}`}
              sx={{
                "&:hover": {
                  backgroundColor:
                    theme.colorScheme === "dark"
                      ? theme.colors.dark[5]
                      : theme.colors.gray[0],
                },
              }}
            >
              <Group>
                <img
                  src={category.img}
                  alt={category.name}
                  width={50}
                  height={50}
                  style={{ objectFit: "contain" }}
                />
                <Text>{category.name}</Text>
              </Group>
            </Card>
          </Grid.Col>
        ))}
      </Grid>
    </Stack>
  );
}

export default ClientHomeFeaturedCategories;
// import React from "react";
// import {
//   Button,
//   Card,
//   Grid,
//   Group,
//   Stack,
//   Text,
//   Title,
//   useMantineTheme,
// } from "@mantine/core";
// import { List } from "tabler-icons-react";
// import PageConfigs from "pages/PageConfigs";
// import { Link } from "react-router-dom";
// import MockUtils from "utils/MockUtils";

// function ClientHomeFeaturedCategories() {
//   const theme = useMantineTheme();

//   return (
//     <Stack>
//       <Group position="apart">
//         <Title order={2}>
//           <Text color="#14372fe4" inherit>
//             Danh mục nổi bật
//           </Text>
//         </Title>{" "}
//         *
//       </Group>
//       <Grid>
//         {MockUtils.featuredCategories.map((category) => {
//           const CategoryIcon =
//             PageConfigs.categorySlugIconMap[category.categorySlug];

//           return (
//             <Grid.Col key={category.categorySlug} span={6} sm={4} md={3}>
//               <Card
//                 radius="md"
//                 shadow="sm"
//                 p="lg"
//                 component={Link}
//                 to={"/category/" + category.categorySlug}
//                 sx={{
//                   "&:hover": {
//                     backgroundColor:
//                       theme.colorScheme === "dark"
//                         ? theme.colors.dark[5]
//                         : theme.colors.gray[0],
//                   },
//                 }}
//               >
//                 <Group>
//                   <CategoryIcon size={50} strokeWidth={1} />
//                   <Text>{category.categoryName}</Text>
//                 </Group>
//               </Card>
//             </Grid.Col>
//           );
//         })}
//       </Grid>
//     </Stack>
//   );
// }

// export default ClientHomeFeaturedCategories;

{
  /* <Button
          component={Link}
          to="/all-categories"
          variant="light"
          leftIcon={<List size={16} />}
          radius="md"
        >
          Xem tất cả
        </Button> */
}
