import {
  Box,
  Button,
  Grid,
  Accordion,
  Span,
  HStack,
  Heading,
  IconButton,
  Text,
  Stack,
  Separator,
  Drawer,
  Icon,
  Badge,
  VisuallyHidden,
  Table,
  SimpleGrid,
  Link,
  Menu,
  Portal,
} from "@chakra-ui/react";
import {
  FiCheck,
  FiX,
  FiMenu,
  FiShield,
  FiZap,
  FiClock,
  FiTrendingUp,
  FiUsers,
  FiAward,
  FiPhone,
  FiMail,
  FiMapPin,
  FiGlobe,
} from "react-icons/fi";
import { useState } from "react";
import type { IconType } from "react-icons";

type Tier = {
  id: string;
  name: string;
  price?: string;
  highlight?: boolean;
  ctaLabel?: string;
};

type Feature = {
  id: string;
  label: string;
  availableIn: Record<string, boolean>;
};

const tiers: Tier[] = [
  { id: "tier1", name: "Тариф 1", price: "₽990/мес", ctaLabel: "Выбрать" },
  {
    id: "tier2",
    name: "Тариф 2",
    price: "₽1 990/мес",
    ctaLabel: "Выбрать",
    highlight: true,
  },
  { id: "tier3", name: "Тариф 3", price: "₽3 490/мес", ctaLabel: "Выбрать" },
];

const features: Feature[] = [
  {
    id: "feat1",
    label: "Поддержка 24/7",
    availableIn: { tier1: true, tier2: true, tier3: true },
  },
  {
    id: "feat2",
    label: "Личный менеджер",
    availableIn: { tier1: false, tier2: true, tier3: true },
  },
  {
    id: "feat3",
    label: "Интеграции API",
    availableIn: { tier1: false, tier2: true, tier3: true },
  },
  {
    id: "feat4",
    label: "Расширенная аналитика",
    availableIn: { tier1: false, tier2: false, tier3: true },
  },
  {
    id: "feat5",
    label: "Обучение команды",
    availableIn: { tier1: false, tier2: true, tier3: true },
  },
  {
    id: "feat6",
    label: "Бэкапы и SLA",
    availableIn: { tier1: true, tier2: true, tier3: true },
  },
];

export const AvailabilityIcon = ({ value }: { value: boolean }) => {
  return (
    <HStack justify="center">
      <Icon
        as={value ? FiCheck : FiX}
        boxSize="18px"
        color={value ? "green.500" : "red.500"}
        aria-hidden
      />
      <VisuallyHidden>{value ? "Есть" : "Нет"}</VisuallyHidden>
    </HStack>
  );
};

export const PricingComparisonSection = () => {
  return (
    <Box as="section" bg="bg" py={{ base: 10, md: 16 }}>
      <Box maxW="7xl" mx="auto">
        <Heading size="2xl" letterSpacing="tight">
          Сравнение тарифов
        </Heading>
        <Text mt="3" color="fg.muted" maxW="2xl">
          Галочка означает, что услуга включена в тариф, крестик — отсутствует.
        </Text>

        <Box mt="8" overflowX="auto">
          <Table.Root size={{ base: "sm", md: "md" }} stickyHeader>
            <Table.Caption srOnly>
              Сравнительная таблица тарифов и услуг
            </Table.Caption>

            <Table.Header>
              <Table.Row>
                <Table.ColumnHeader
                  position="sticky"
                  left="0"
                  zIndex={1}
                  bg="bg"
                  w={{ base: "240px", md: "360px" }}
                >
                  Услуги
                </Table.ColumnHeader>

                {tiers.map((tier) => (
                  <Table.ColumnHeader key={tier.id} textAlign="center">
                    <HStack justify="center" gap="2">
                      <Text as="span" fontWeight="semibold">
                        {tier.name}
                      </Text>
                      {tier.highlight && (
                        <Badge colorPalette="green">Рекомендуем</Badge>
                      )}
                    </HStack>
                    {tier.price && (
                      <Text mt="1" fontSize="sm" color="fg.muted">
                        {tier.price}
                      </Text>
                    )}
                  </Table.ColumnHeader>
                ))}
              </Table.Row>
            </Table.Header>

            <Table.Body>
              {features.map((feature) => (
                <Table.Row key={feature.id}>
                  <Table.Cell
                    position="sticky"
                    left="0"
                    zIndex={1}
                    bg="bg"
                    fontWeight="medium"
                  >
                    {feature.label}
                  </Table.Cell>

                  {tiers.map((tier) => (
                    <Table.Cell key={tier.id} textAlign="center">
                      <AvailabilityIcon
                        value={!!feature.availableIn[tier.id]}
                      />
                    </Table.Cell>
                  ))}
                </Table.Row>
              ))}

              <Table.Row>
                <Table.Cell position="sticky" left="0" zIndex={1} bg="bg" />
                {tiers.map((tier) => (
                  <Table.Cell key={tier.id} textAlign="center">
                    <Button
                      size="sm"
                      variant={tier.highlight ? "solid" : "subtle"}
                      colorPalette={tier.highlight ? "green" : "gray"}
                    >
                      {tier.ctaLabel ?? "Оформить"}
                    </Button>
                  </Table.Cell>
                ))}
              </Table.Row>
            </Table.Body>
          </Table.Root>
        </Box>
      </Box>
    </Box>
  );
};

export type Locale = "ru" | "en";

type LanguageSwitcherProps = {
  current: Locale;
  onChange: (lang: Locale) => void;
  size?: "xs" | "sm" | "md" | "lg";
  variant?: "ghost" | "outline" | "solid";
};

export const LanguageSwitcher = ({
  current,
  onChange,
  size = "sm",
  variant = "ghost",
}: LanguageSwitcherProps) => {
  return (
    <Menu.Root>
      <Menu.Trigger asChild>
        <Button variant={variant} size={size}>
          <Icon>
            <FiGlobe />
          </Icon>
          Open
        </Button>
      </Menu.Trigger>
      <Portal>
        <Menu.Positioner>
          <Menu.Content>
            <Menu.Item value="new-txt">New Text File</Menu.Item>
            <Menu.Item value="new-file">New File...</Menu.Item>
            <Menu.Item value="new-win">New Window</Menu.Item>
            <Menu.Item value="open-file">Open File...</Menu.Item>
            <Menu.Item value="export">Export</Menu.Item>
          </Menu.Content>
        </Menu.Positioner>
      </Portal>
    </Menu.Root>
  );
};

export const Header = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Box
        as="header"
        position="sticky"
        top="0"
        bg="bg"
        borderBottomWidth="1px"
        zIndex="docked"
      >
        <Grid templateColumns="1fr auto 1fr" alignItems="center" h="16" px="6">
          <Box>
            <LanguageSwitcher current={"ru"} onChange={() => {}} />
          </Box>
          <HStack
            as="nav"
            aria-label="Главная навигация"
            gap="6"
            display={{ base: "none", md: "flex" }}
          >
            <Button variant="ghost">Главная</Button>
            <Button variant="ghost">О нас</Button>
            <Button variant="ghost">Контакты</Button>
          </HStack>
          <HStack justify="flex-end" gap="2">
            <Button
              variant="solid"
              display={{ base: "none", md: "inline-flex" }}
            >
              Логин
            </Button>
            <IconButton
              aria-label="Открыть меню"
              variant="ghost"
              display={{ base: "inline-flex", md: "none" }}
              onClick={() => setOpen(true)}
            >
              <FiMenu />
            </IconButton>
          </HStack>
        </Grid>
      </Box>

      <Drawer.Root
        open={open}
        onOpenChange={(e) => setOpen(e.open)}
        placement="start"
      >
        <Drawer.Backdrop />
        <Drawer.Positioner>
          <Drawer.Content>
            <Drawer.CloseTrigger />
            <Drawer.Header>Меню</Drawer.Header>
            <Drawer.Body>
              <Stack gap="2">
                <Button
                  variant="ghost"
                  justifyContent="flex-start"
                  onClick={() => setOpen(false)}
                >
                  Главная
                </Button>
                <Button
                  variant="ghost"
                  justifyContent="flex-start"
                  onClick={() => setOpen(false)}
                >
                  О нас
                </Button>
                <Button
                  variant="ghost"
                  justifyContent="flex-start"
                  onClick={() => setOpen(false)}
                >
                  Контакты
                </Button>
                <Separator />
                <Button onClick={() => setOpen(false)}>Логин</Button>
              </Stack>
            </Drawer.Body>
          </Drawer.Content>
        </Drawer.Positioner>
      </Drawer.Root>
    </>
  );
};

export const Hero = () => {
  return (
    <Box as="section" bg="bg" aria-labelledby="hero-title">
      <Grid
        templateColumns={{ base: "1fr", md: "1.1fr 0.9fr" }}
        gap={{ base: 10, md: 12 }}
        alignItems="center"
      >
        {/* Левая колонка — текст и призывы к действию */}
        <Box>
          <Heading id="hero-title" size="3xl" letterSpacing="tight">
            Профессиональная услуга компании
          </Heading>
          <Text mt="4" fontSize="lg" color="fg.muted" maxW="container.sm">
            Короткое и ясное ценностное предложение: чем вы помогаете клиентам,
            какую проблему решаете и какой ключевой результат они получат.
          </Text>

          <HStack mt="8" gap="4" wrap="wrap">
            <Button size="lg" variant="solid" colorScheme="teal">
              Оформить заявку
            </Button>
            <Button size="lg" variant="outline">
              Узнать подробнее
            </Button>
          </HStack>

          <HStack mt="6" gap="6" color="fg.muted" fontSize="sm" wrap="wrap">
            <Text>• Без скрытых платежей</Text>
            <Text>• Поддержка 24/7</Text>
            <Text>• Гарантия результата</Text>
          </HStack>
        </Box>

        {/* Правая колонка — место под визуал/изображение/иллюстрацию */}
        <Box>
          <Box
            role="img"
            aria-label="Визуал услуги"
            rounded="2xl"
            borderWidth="1px"
            borderStyle="dashed"
            borderColor="border"
            minH={{ base: "240px", md: "360px" }}
            bgGradient="linear(to-br, teal.500/10, purple.500/10)"
            display="flex"
            alignItems="center"
            justifyContent="center"
            color="fg.muted"
            textAlign="center"
            px="6"
          >
            Место для визуала
            {/* Пример: замените на изображение или иллюстрацию
                  <Image src="/images/hero-visual.png" alt="Демонстрация услуги" rounded="2xl" objectFit="cover" w="100%" h="100%" />
              */}
          </Box>
        </Box>
      </Grid>
    </Box>
  );
};

export const CustomAccordion = () => {
  return (
    <Box as="section" bg="bg" aria-labelledby="hero-title">
      <Accordion.Root collapsible defaultValue={["b"]}>
        {items.map((item, index) => (
          <Accordion.Item key={index} value={item.value}>
            <Accordion.ItemTrigger>
              <Span flex="1">{item.title}</Span>
              <Accordion.ItemIndicator />
            </Accordion.ItemTrigger>
            <Accordion.ItemContent>
              <Accordion.ItemBody>{item.text}</Accordion.ItemBody>
            </Accordion.ItemContent>
          </Accordion.Item>
        ))}
      </Accordion.Root>
    </Box>
  );
};

const items = [
  { value: "a", title: "First Item", text: "Some value 1..." },
  { value: "b", title: "Second Item", text: "Some value 2..." },
  { value: "c", title: "Third Item", text: "Some value 3..." },
];

export type Advantage = {
  id: string;
  title: string;
  description: string;
  icon: IconType;
  badge?: string;
};

export const ADVANTAGES: Advantage[] = [
  {
    id: "adv-secure",
    title: "Надёжность и безопасность",
    description:
      "Защита данных, резервные копии и мониторинг. Ваша инфраструктура под контролем 24/7.",
    icon: FiShield,
    badge: "SLA",
  },
  {
    id: "adv-speed",
    title: "Быстрый старт",
    description:
      "Запуск за считанные дни: готовые шаблоны, отлаженные процессы и опытная команда.",
    icon: FiZap,
  },
  {
    id: "adv-support",
    title: "Поддержка 24/7",
    description:
      "Реакция за минуты и понятные ответы. Помогаем решать задачи без задержек.",
    icon: FiClock,
  },
  {
    id: "adv-scale",
    title: "Масштабирование без боли",
    description:
      "Архитектура, рассчитанная на рост. Добавляйте мощности по мере необходимости.",
    icon: FiTrendingUp,
  },
  {
    id: "adv-team",
    title: "Экспертная команда",
    description:
      "Практический опыт внедрений в разных отраслях — от стартапов до enterprise.",
    icon: FiUsers,
  },
  {
    id: "adv-quality",
    title: "Гарантия качества",
    description:
      "Прозрачные метрики, регламенты и контроль качества на каждом этапе.",
    icon: FiAward,
  },
];

export const AdvantagesSection = () => {
  return (
    <Box as="section" bg="bg" py={{ base: 10, md: 16 }}>
      <Stack gap={{ base: 6, md: 8 }}>
        <Stack gap={3}>
          <Heading size="2xl" letterSpacing="tight">
            Почему выбирают нас
          </Heading>
          <Text color="fg.muted" maxW="2xl">
            Коротко о ключевых преимуществах, которые помогают вам получать
            результат быстрее и надёжнее.
          </Text>
        </Stack>

        <SimpleGrid
          columns={{ base: 1, sm: 2, lg: 3 }}
          gap={{ base: 4, md: 6 }}
        >
          {ADVANTAGES.map((item) => (
            <Box
              key={item.id}
              as="article"
              role="group"
              borderWidth="1px"
              borderColor="border"
              rounded="xl"
              bg="bg"
              p={{ base: 5, md: 6 }}
              transition="transform 0.2s ease, box-shadow 0.2s ease"
              _hover={{ transform: "translateY(-2px)", boxShadow: "md" }}
            >
              <Stack gap={4}>
                <Box
                  w={12}
                  h={12}
                  rounded="lg"
                  bg="bg.muted"
                  display="grid"
                  placeItems="center"
                >
                  <Icon
                    as={item.icon}
                    boxSize={6}
                    color="fg.muted"
                    aria-hidden
                  />
                </Box>

                <HStack gap={3} align="center">
                  <Heading as="h3" size="md">
                    {item.title}
                  </Heading>
                  {item.badge && (
                    <Badge colorPalette="green" variant="subtle">
                      {item.badge}
                    </Badge>
                  )}
                </HStack>

                <Text color="fg.muted">{item.description}</Text>
              </Stack>
            </Box>
          ))}
        </SimpleGrid>
      </Stack>
    </Box>
  );
};

export function Footer() {
  return (
    <Box
      as="footer"
      mt={{ base: 10, md: 16 }}
      borderTopWidth="1px"
      bg="bg.muted"
    >
      <Box
        maxW="7xl"
        mx="auto"
        px={{ base: 4, md: 6 }}
        py={{ base: 8, md: 12 }}
      >
        <SimpleGrid columns={{ base: 1, md: 3 }} gap={{ base: 6, md: 8 }}>
          <Stack gap={2}>
            <Text fontSize="lg" fontWeight="bold">
              ООО «Ваша Компания»
            </Text>
            <Text color="fg.muted">
              Отвечаем быстро и с заботой. Будем рады помочь!
            </Text>
          </Stack>

          <Stack gap={2}>
            <HStack align="start">
              <Icon
                as={FiClock}
                boxSize={5}
                color="fg.muted"
                mt="1"
                aria-hidden
              />
              <Stack gap={1}>
                <Text fontWeight="medium">Время работы</Text>
                <Text as="div">
                  <time dateTime="Mo-Fr 09:00-18:00">Пн—Пт: 09:00–18:00</time>
                </Text>
                <Text as="div">
                  <time dateTime="Sa 10:00-16:00">Сб: 10:00-16:00</time>
                </Text>
                <Text>Вс: выходной</Text>
              </Stack>
            </HStack>
          </Stack>

          <Stack gap={2}>
            <Text fontWeight="medium">Контакты</Text>
            <HStack>
              <Icon as={FiPhone} boxSize={5} color="fg.muted" aria-hidden />
              <Link href="tel:+79991234567">+7 (999) 123‑45‑67</Link>
            </HStack>
            <HStack>
              <Icon as={FiMail} boxSize={5} color="fg.muted" aria-hidden />
              <Link href="mailto:support@company.tld">support@company.tld</Link>
            </HStack>
            <HStack align="start">
              <Icon
                as={FiMapPin}
                boxSize={5}
                color="fg.muted"
                mt="1"
                aria-hidden
              />
              <Text>г. Москва, ул. Примерная, д. 1</Text>
            </HStack>
          </Stack>
        </SimpleGrid>

        <Separator my={{ base: 6, md: 8 }} />

        <Text fontSize="sm" color="fg.muted">
          © {new Date().getFullYear()} ООО «Ваша Компания». Все права защищены.
        </Text>
      </Box>
    </Box>
  );
}

function App() {
  return (
    <Box as={"main"}>
      <Header />

      <Box
        maxW="7xl"
        mx="auto"
        px={{ base: 6, md: 10 }}
        py={{ base: 12, md: 24 }}
      >
        <Hero />
        <PricingComparisonSection />
        <AdvantagesSection />
        <CustomAccordion />
      </Box>

      <Footer />
    </Box>
  );
}

export default App;
