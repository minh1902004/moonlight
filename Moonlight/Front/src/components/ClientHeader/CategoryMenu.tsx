/* eslint-disable */

import React, { Dispatch, SetStateAction, useState } from "react";
import {
  Anchor,
  Grid,
  Group,
  ScrollArea,
  Skeleton,
  Stack,
  Tabs,
  Text,
  ThemeIcon,
  useMantineTheme,
  Popover,
  Box,
  Divider,
} from "@mantine/core";
import { useNavigate } from "react-router-dom";
import PageConfigs from "pages/PageConfigs";
import { useQuery } from "react-query";
import { ClientCategoryResponse, CollectionWrapper } from "types";
import FetchUtils, { ErrorMessage } from "utils/FetchUtils";
import ResourceURL from "constants/ResourceURL";
import NotifyUtils from "utils/NotifyUtils";
import { AlertTriangle, ChevronDown, ChevronRight } from "tabler-icons-react";

function TreeItem({
  category,
  level = 0,
  onNavigate,
}: {
  category: ClientCategoryResponse;
  level?: number;
  onNavigate: (slug: string) => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const theme = useMantineTheme();
  const hasChildren = category.categoryChildren?.length > 0;

  return (
    <Box pl={level * 12} mt={4}>
      <Group
        spacing={6}
        onClick={() => {
          if (hasChildren) {
            setExpanded((prev) => !prev);
          } else {
            onNavigate(category.categorySlug);
          }
        }}
        sx={{
          cursor: "pointer",
          padding: "4px 8px",
          borderRadius: theme.radius.sm,
          "&:hover": {
            backgroundColor: theme.colors.gray[1],
          },
        }}
      >
        <ThemeIcon variant="light" size="sm" radius="xl">
          {hasChildren ? (
            expanded ? (
              <ChevronDown size={16} />
            ) : (
              <ChevronRight size={16} />
            )
          ) : (
            <Box style={{ width: 16, height: 16 }} />
          )}
        </ThemeIcon>
        <Text size="sm" weight={500}>
          {category.categoryName}
        </Text>
      </Group>

      {hasChildren && expanded && (
        <Stack spacing={0} mt={4}>
          {category.categoryChildren!.map((child, index) => (
            <TreeItem
              key={index}
              category={child}
              level={level + 1}
              onNavigate={onNavigate}
            />
          ))}
        </Stack>
      )}
    </Box>
  );
}

function CategoryMenu({
  setOpenedCategoryMenu,
}: {
  setOpenedCategoryMenu: Dispatch<SetStateAction<boolean>>;
}) {
  const theme = useMantineTheme();
  const navigate = useNavigate();

  const {
    data: categoryResponses,
    isLoading: isLoadingCategoryResponses,
    isError: isErrorCategoryResponses,
  } = useQuery<CollectionWrapper<ClientCategoryResponse>, ErrorMessage>(
    ["client-api", "categories", "getAllCategories"],
    () => FetchUtils.get(ResourceURL.CLIENT_CATEGORY),
    {
      onError: () => NotifyUtils.simpleFailed("Lấy dữ liệu không thành công"),
      refetchOnWindowFocus: false,
      keepPreviousData: true,
    }
  );
  // const handleNavigate = (slug: string, isLevelOne: boolean) => {
  //   setOpenedCategoryMenu(false);
  //   const path = isLevelOne
  //     ? `/category/${slug}?includeChildren=true`
  //     : `/category/${slug}`;
  //   setTimeout(() => navigate(path), 200);
  // };

  const handleNavigate = (slug: string) => {
    setOpenedCategoryMenu(false);
    setTimeout(() => navigate("/category/" + slug), 200);
  };

  if (isLoadingCategoryResponses) {
    return (
      <Stack>
        {Array(5)
          .fill(0)
          .map((_, index) => (
            <Skeleton key={index} height={50} radius="md" />
          ))}
      </Stack>
    );
  }

  if (isErrorCategoryResponses) {
    return (
      <Stack
        my={theme.spacing.xl}
        sx={{ alignItems: "center", color: theme.colors.pink[6] }}
      >
        <AlertTriangle size={125} strokeWidth={1} />
        <Text size="xl" weight={500}>
          Đã có lỗi xảy ra
        </Text>
      </Stack>
    );
  }

  return (
    <ScrollArea style={{ height: 300 }}>
      <Stack spacing={4}>
        {(categoryResponses?.content || []).map((cat, index) => (
          <TreeItem key={index} category={cat} onNavigate={handleNavigate} />
        ))}
      </Stack>
    </ScrollArea>
  );
}

export default CategoryMenu;
// function CategoryMenu({
//   setOpenedCategoryMenu,
// }: {
//   setOpenedCategoryMenu: Dispatch<SetStateAction<boolean>>;
// }) {
//   const theme = useMantineTheme();

//   const navigate = useNavigate();

//   const [openedIndex, setOpenedIndex] = React.useState<number | null>(null);

//   const {
//     data: categoryResponses,
//     isLoading: isLoadingCategoryResponses,
//     isError: isErrorCategoryResponses,
//   } = useQuery<CollectionWrapper<ClientCategoryResponse>, ErrorMessage>(
//     ["client-api", "categories", "getAllCategories"],
//     () => FetchUtils.get(ResourceURL.CLIENT_CATEGORY),
//     {
//       onError: () => NotifyUtils.simpleFailed("Lấy dữ liệu không thành công"),
//       refetchOnWindowFocus: false,
//       keepPreviousData: true,
//     }
//   );

//   if (isLoadingCategoryResponses) {
//     return (
//       <Stack>
//         {Array(5)
//           .fill(0)
//           .map((_, index) => (
//             <Skeleton key={index} height={50} radius="md" />
//           ))}
//       </Stack>
//     );
//   }

//   if (isErrorCategoryResponses) {
//     return (
//       <Stack
//         my={theme.spacing.xl}
//         sx={{ alignItems: "center", color: theme.colors.pink[6] }}
//       >
//         <AlertTriangle size={125} strokeWidth={1} />
//         <Text size="xl" weight={500}>
//           Đã có lỗi xảy ra
//         </Text>
//       </Stack>
//     );
//   }

//   const handleAnchor = (path: string) => {
//     setOpenedCategoryMenu(false);
//     setTimeout(() => navigate(path), 200);
//   };

//   return (
//     <Stack spacing={0} align="flex-start" sx={{ width: 260 }}>
//       {categoryResponses?.content.map((firstCategory, index) => {
//         const isOpen = openedIndex === index;

//         const target = (
//           <Box
//             sx={(theme) => ({
//               width: "100%",
//               padding: `${theme.spacing.sm}px ${theme.spacing.md}px`,
//               borderRadius: theme.radius.md,
//               backgroundColor: isOpen ? theme.colors.dark[0] : "transparent", // màu nền khi mở là màu đen nhạt
//               cursor: "pointer",
//               transition: "background-color 0.3s ease",
//               "&:hover": {
//                 backgroundColor: theme.colors.dark[1], // hover màu đen đậm hơn
//               },
//               userSelect: "none",
//               fontWeight: 600,
//               fontSize: theme.fontSizes.md,
//               color: theme.colors.dark[9], // chữ màu đen
//             })}
//             onMouseEnter={() => setOpenedIndex(index)}
//             onMouseLeave={() => setTimeout(() => setOpenedIndex(null), 300)}
//             onClick={() =>
//               handleAnchor("/category/" + firstCategory.categorySlug)
//             }
//           >
//             {firstCategory.categoryName}
//           </Box>
//         );

//         return (
//           <Popover
//             key={index}
//             width={300}
//             position="right"
//             shadow="lg"
//             opened={isOpen}
//             onClose={() => setOpenedIndex(null)}
//             trapFocus={false}
//             closeOnEscape
//             closeOnClickOutside
//             target={target}
//             zIndex={300}
//           >
//             <Box
//               onMouseEnter={() => setOpenedIndex(index)}
//               onMouseLeave={() => setTimeout(() => setOpenedIndex(null), 300)}
//               sx={(theme) => ({
//                 pointerEvents: "auto",
//                 padding: theme.spacing.lg,
//                 minHeight: 320,
//                 maxHeight: 400,
//                 overflow: "hidden",

//               })}
//             >
//               <ScrollArea style={{ height: 350 }}>
//                 <Grid gutter="xl">
//                   {firstCategory.categoryChildren.map((secondCategory, i) => (
//                     <Grid.Col
//                       span={12 / firstCategory.categoryChildren.length}
//                       key={i}
//                     >
//                       <Stack spacing={4}>
//                         <Anchor
//                           weight={700}
//                           size="md"
//                           sx={(theme) => ({
//                             color: theme.colors.dark[9], // chữ đen đậm
//                             fontSize: theme.fontSizes.md,
//                             marginBottom: 2,
//                             cursor: "pointer",
//                             "&:hover": {
//                               color: theme.colors.dark[7],
//                               textDecoration: "underline",
//                             },
//                             userSelect: "none",
//                             transition: "color 0.3s ease",
//                           })}
//                           onClick={() =>
//                             handleAnchor(
//                               "/category/" + secondCategory.categorySlug
//                             )
//                           }
//                         >
//                           {secondCategory.categoryName}
//                         </Anchor>

//                         <Divider my={2} color="#eee" />

//                         <Stack spacing={0}>
//                           {secondCategory.categoryChildren.map(
//                             (thirdCategory, j) => (
//                               <Anchor
//                                 key={j}
//                                 size="sm"
//                                 sx={(theme) => ({
//                                   color: theme.colors.dark[7], // chữ đen nhạt
//                                   fontSize: theme.fontSizes.sm,
//                                   paddingLeft: 6,
//                                   paddingTop: 4,
//                                   paddingBottom: 4,
//                                   borderRadius: theme.radius.sm,
//                                   cursor: "pointer",
//                                   userSelect: "none",
//                                   transition:
//                                     "background-color 0.3s ease, color 0.3s ease",
//                                   "&:hover": {
//                                     backgroundColor: theme.colors.gray[0], // hover nền xám nhạt
//                                     color: theme.colors.dark[9], // hover chữ đen đậm
//                                   },
//                                 })}
//                                 onClick={() =>
//                                   handleAnchor(
//                                     "/category/" + thirdCategory.categorySlug
//                                   )
//                                 }
//                               >
//                                 {thirdCategory.categoryName}
//                               </Anchor>
//                             )
//                           )}
//                         </Stack>
//                       </Stack>
//                     </Grid.Col>
//                   ))}
//                 </Grid>
//               </ScrollArea>
//             </Box>
//           </Popover>
//         );
//       })}
//     </Stack>
//   );
// }

// export default CategoryMenu;

// <Tabs variant="pills" tabPadding="md">
//   {categoryResponses?.content.map((firstCategory, index) => {
//     const FirstCategoryIcon =
//       PageConfigs.categorySlugIconMap[firstCategory.categorySlug];

//     return (
//       <Tabs.Tab
//         key={index}
//         label={firstCategory.categoryName}
//         // icon={<FirstCategoryIcon size={14} />}
//       >
//         <Stack>
//           <Group>
//             {/* <ThemeIcon variant="light" size={42}>
//               <FirstCategoryIcon />
//             </ThemeIcon> */}
//             <Anchor
//               sx={{ fontSize: theme.fontSizes.sm * 2 }}
//               weight={500}
//               onClick={() =>
//                 handleAnchor("/category/" + firstCategory.categorySlug)
//               }
//             >
//               {firstCategory.categoryName}
//             </Anchor>
//           </Group>
//           <ScrollArea style={{ height: 325 }}>
//             <Grid sx={{ width: "100%" }}>
//               {firstCategory.categoryChildren.map(
//                 (secondCategory, index) => (
//                   <Grid.Col
//                     span={6}
//                     xs={4}
//                     sm={3}
//                     md={2.4}
//                     mb="sm"
//                     key={index}
//                   >
//                     <Stack spacing="xs">
//                       <Anchor
//                         weight={500}
//                         color="pink"
//                         onClick={() =>
//                           handleAnchor(
//                             "/category/" + secondCategory.categorySlug
//                           )
//                         }
//                       >
//                         {secondCategory.categoryName}
//                       </Anchor>
//                       {secondCategory.categoryChildren.map(
//                         (thirdCategory, index) => (
//                           <Anchor
//                             key={index}
//                             onClick={() =>
//                               handleAnchor(
//                                 "/category/" + thirdCategory.categorySlug
//                               )
//                             }
//                           >
//                             {thirdCategory.categoryName}
//                           </Anchor>
//                         )
//                       )}
//                     </Stack>
//                   </Grid.Col>
//                 )
//               )}
//             </Grid>
//           </ScrollArea>
//         </Stack>
//       </Tabs.Tab>
//     );
//   })}
// </Tabs>
