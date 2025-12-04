import { Outlet, useNavigate, useLocation } from 'react-router-dom'
import {
    AppShell,
    Burger,
    Group,
    NavLink,
    Text,
    ActionIcon,
    useMantineColorScheme,
    Tooltip,
    Badge,
    Box,
    Avatar,
    Menu,

} from '@mantine/core'
import { useDisclosure } from '@mantine/hooks'
import {
    IconHome,
    IconBook,
    IconCalendar,
    IconCreditCard,
    IconSettings,
    IconSun,
    IconMoon,
    IconBell,
    IconLogout,
    IconUser,
    IconClipboardList,
    IconSchool,
} from '@tabler/icons-react'
import { useAuth } from '../context'
import type { UserWithStudent } from '../types'
import styles from './StudentLayout.module.css'

const navItems = [
    { icon: IconHome, label: 'Dashboard', href: '/student/dashboard' },
    { icon: IconClipboardList, label: 'KRS', href: '/student/krs' },
    { icon: IconCalendar, label: 'Jadwal Kuliah', href: '/student/schedule' },
    { icon: IconBook, label: 'Absensi', href: '/student/absensi' },
    { icon: IconSchool, label: 'Nilai', href: '/student/grades' },
    { icon: IconCreditCard, label: 'Pembayaran', href: '/student/payment' },
    { icon: IconSettings, label: 'Pengaturan', href: '/student/settings' },
]

export function StudentLayout() {
    const [opened, { toggle }] = useDisclosure()
    const { colorScheme, toggleColorScheme } = useMantineColorScheme()
    const { user, logout } = useAuth()
    const navigate = useNavigate()
    const location = useLocation()
    const studentUser = user as UserWithStudent

    const handleLogout = async () => {
        await logout()
        navigate('/login')
    }

    return (
        <AppShell
            header={{ height: 70 }}
            navbar={{
                width: 280,
                breakpoint: 'sm',
                collapsed: { mobile: !opened },
            }}
            padding="md"
            className={styles.shell}
        >
            <AppShell.Header className={styles.header}>
                <Group h="100%" px="md" justify="space-between">
                    <Group>
                        <Burger opened={opened} onClick={toggle} hiddenFrom="sm" size="sm" />
                        <Box className={styles.logo}>
                            <Text size="xl" fw={800} className="gradient-text">
                                SISTER
                            </Text>
                            <Badge variant="light" color="violet" size="xs" ml={8}>
                                Student
                            </Badge>
                        </Box>
                    </Group>

                    <Group gap="xs">
                        <Tooltip label="Notifikasi">
                            <ActionIcon variant="subtle" size="lg" radius="xl" color="gray">
                                <IconBell size={20} />
                            </ActionIcon>
                        </Tooltip>
                        <Tooltip label={colorScheme === 'dark' ? 'Mode Terang' : 'Mode Gelap'}>
                            <ActionIcon
                                onClick={toggleColorScheme}
                                variant="subtle"
                                size="lg"
                                radius="xl"
                                color="gray"
                            >
                                {colorScheme === 'dark' ? <IconSun size={20} /> : <IconMoon size={20} />}
                            </ActionIcon>
                        </Tooltip>

                        <Menu shadow="md" width={200} position="bottom-end">
                            <Menu.Target>
                                <ActionIcon variant="subtle" size="lg" radius="xl">
                                    <Avatar size="sm" color="violet" radius="xl">
                                        {studentUser?.name?.charAt(0).toUpperCase()}
                                    </Avatar>
                                </ActionIcon>
                            </Menu.Target>
                            <Menu.Dropdown>
                                <Menu.Label>
                                    <Text fw={500}>{studentUser?.name}</Text>
                                    <Text size="xs" c="dimmed">{studentUser?.student?.nim}</Text>
                                </Menu.Label>
                                <Menu.Divider />
                                <Menu.Item leftSection={<IconUser size={14} />}>
                                    Profil
                                </Menu.Item>
                                <Menu.Item leftSection={<IconSettings size={14} />}>
                                    Pengaturan
                                </Menu.Item>
                                <Menu.Divider />
                                <Menu.Item
                                    color="red"
                                    leftSection={<IconLogout size={14} />}
                                    onClick={handleLogout}
                                >
                                    Keluar
                                </Menu.Item>
                            </Menu.Dropdown>
                        </Menu>
                    </Group>
                </Group>
            </AppShell.Header>

            <AppShell.Navbar p="md" className={styles.navbar}>
                <Box className={styles.navContent}>
                    <Text size="xs" fw={500} c="dimmed" mb="sm" tt="uppercase">
                        Menu Utama
                    </Text>
                    {navItems.map((item) => (
                        <NavLink
                            key={item.href}
                            label={item.label}
                            leftSection={<item.icon size={20} stroke={1.5} />}
                            active={location.pathname === item.href}
                            onClick={() => {
                                navigate(item.href)
                                toggle()
                            }}
                            className={styles.navLink}
                            variant="filled"
                        />
                    ))}
                </Box>
            </AppShell.Navbar>

            <AppShell.Main className={styles.main}>
                <Outlet />
            </AppShell.Main>
        </AppShell>
    )
}
