import { useEffect, useState } from 'react'
import {
    Container,
    Title,
    Text,
    SimpleGrid,
    Card,
    Group,
    Badge,
    ThemeIcon,
    Stack,
    Paper,
    Avatar,
    Box,
    Table,
    Skeleton,
} from '@mantine/core'
import {
    IconBook,
    IconCalendar,
    IconCreditCard,
    IconChartBar,
    IconClock,
    IconMapPin,
} from '@tabler/icons-react'
import { useAuth } from '../../context'
import { enrollmentService } from '../../services'
import type { UserWithStudent, Enrollment, Day } from '../../types'
import styles from './StudentDashboard.module.css'

const dayTranslation: Record<Day, string> = {
    MONDAY: 'Senin',
    TUESDAY: 'Selasa',
    WEDNESDAY: 'Rabu',
    THURSDAY: 'Kamis',
    FRIDAY: 'Jumat',
    SATURDAY: 'Sabtu',
}

export function StudentDashboard() {
    const { user } = useAuth()
    const studentUser = user as UserWithStudent
    const [enrollments, setEnrollments] = useState<Enrollment[]>([])
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        loadEnrollments()
    }, [])

    const loadEnrollments = async () => {
        try {
            const response = await enrollmentService.getAll()
            setEnrollments(response.data || [])
        } catch (error) {
            console.error('Error loading enrollments:', error)
        } finally {
            setIsLoading(false)
        }
    }

    const totalSKS = enrollments.reduce((acc, e) => acc + (e.schedule?.course?.sks || 0), 0)

    return (
        <Container size="xl" py="xl">
            {/* Welcome Section */}
            <Paper className={styles.welcomeCard} p="xl" radius="lg" mb="xl">
                <Group justify="space-between" wrap="nowrap">
                    <Group>
                        <Avatar size={80} radius="xl" color="violet">
                            {studentUser?.name?.charAt(0).toUpperCase()}
                        </Avatar>
                        <div>
                            <Text size="sm" c="dimmed">Selamat datang,</Text>
                            <Title order={2}>{studentUser?.name}</Title>
                            <Group gap="xs" mt={4}>
                                <Badge color="violet" variant="light">
                                    {studentUser?.student?.nim}
                                </Badge>
                                <Badge color="cyan" variant="light">
                                    {studentUser?.student?.programStudi}
                                </Badge>
                                <Badge
                                    color={studentUser?.student?.statusStudent === 'ACTIVE' ? 'green' : 'red'}
                                    variant="light"
                                >
                                    {studentUser?.student?.statusStudent === 'ACTIVE' ? 'Aktif' : 'Tidak Aktif'}
                                </Badge>
                            </Group>
                        </div>
                    </Group>
                </Group>
            </Paper>

            {/* Quick Stats */}
            <SimpleGrid cols={{ base: 1, xs: 2, md: 4 }} spacing="lg" mb="xl">
                <Card className={styles.statCard} padding="lg" radius="lg">
                    <Group justify="space-between">
                        <div>
                            <Text size="xs" c="dimmed" tt="uppercase" fw={700}>
                                Total SKS
                            </Text>
                            <Text size="xl" fw={700} mt={3}>
                                {totalSKS}
                            </Text>
                        </div>
                        <ThemeIcon size={56} radius="xl" variant="gradient" gradient={{ from: 'violet', to: 'grape' }}>
                            <IconBook size={28} stroke={1.5} />
                        </ThemeIcon>
                    </Group>
                </Card>

                <Card className={styles.statCard} padding="lg" radius="lg">
                    <Group justify="space-between">
                        <div>
                            <Text size="xs" c="dimmed" tt="uppercase" fw={700}>
                                Mata Kuliah
                            </Text>
                            <Text size="xl" fw={700} mt={3}>
                                {enrollments.length}
                            </Text>
                        </div>
                        <ThemeIcon size={56} radius="xl" variant="gradient" gradient={{ from: 'cyan', to: 'blue' }}>
                            <IconCalendar size={28} stroke={1.5} />
                        </ThemeIcon>
                    </Group>
                </Card>

                <Card className={styles.statCard} padding="lg" radius="lg">
                    <Group justify="space-between">
                        <div>
                            <Text size="xs" c="dimmed" tt="uppercase" fw={700}>
                                Semester
                            </Text>
                            <Text size="xl" fw={700} mt={3}>
                                3
                            </Text>
                        </div>
                        <ThemeIcon size={56} radius="xl" variant="gradient" gradient={{ from: 'pink', to: 'grape' }}>
                            <IconChartBar size={28} stroke={1.5} />
                        </ThemeIcon>
                    </Group>
                </Card>

                <Card className={styles.statCard} padding="lg" radius="lg">
                    <Group justify="space-between">
                        <div>
                            <Text size="xs" c="dimmed" tt="uppercase" fw={700}>
                                Pembayaran
                            </Text>
                            <Text size="xl" fw={700} mt={3} c="green">
                                Lunas
                            </Text>
                        </div>
                        <ThemeIcon size={56} radius="xl" variant="gradient" gradient={{ from: 'teal', to: 'green' }}>
                            <IconCreditCard size={28} stroke={1.5} />
                        </ThemeIcon>
                    </Group>
                </Card>
            </SimpleGrid>

            {/* Schedule Section */}
            <Card className={styles.card} padding="xl" radius="lg">
                <Title order={3} mb="xl">Jadwal Kuliah Hari Ini</Title>

                {isLoading ? (
                    <Stack gap="md">
                        {[1, 2, 3].map((i) => (
                            <Skeleton key={i} height={80} radius="md" />
                        ))}
                    </Stack>
                ) : enrollments.length > 0 ? (
                    <Table.ScrollContainer minWidth={500}>
                        <Table verticalSpacing="md" highlightOnHover>
                            <Table.Thead>
                                <Table.Tr>
                                    <Table.Th>Mata Kuliah</Table.Th>
                                    <Table.Th>Hari</Table.Th>
                                    <Table.Th>Waktu</Table.Th>
                                    <Table.Th>Ruangan</Table.Th>
                                    <Table.Th>SKS</Table.Th>
                                </Table.Tr>
                            </Table.Thead>
                            <Table.Tbody>
                                {enrollments.map((enrollment) => (
                                    <Table.Tr key={enrollment.scheduleId}>
                                        <Table.Td>
                                            <Group gap="sm">
                                                <ThemeIcon size={36} radius="md" variant="light" color="violet">
                                                    <IconBook size={18} />
                                                </ThemeIcon>
                                                <div>
                                                    <Text fw={500}>{enrollment.schedule?.course?.name}</Text>
                                                    <Text size="xs" c="dimmed">{enrollment.schedule?.course?.code}</Text>
                                                </div>
                                            </Group>
                                        </Table.Td>
                                        <Table.Td>
                                            <Badge variant="light" color="blue">
                                                {dayTranslation[enrollment.schedule?.day as Day] || enrollment.schedule?.day}
                                            </Badge>
                                        </Table.Td>
                                        <Table.Td>
                                            <Group gap={4}>
                                                <IconClock size={14} />
                                                <Text size="sm">{enrollment.schedule?.time}</Text>
                                            </Group>
                                        </Table.Td>
                                        <Table.Td>
                                            <Group gap={4}>
                                                <IconMapPin size={14} />
                                                <Text size="sm">{enrollment.schedule?.room}</Text>
                                            </Group>
                                        </Table.Td>
                                        <Table.Td>
                                            <Badge variant="filled" color="violet">
                                                {enrollment.schedule?.course?.sks} SKS
                                            </Badge>
                                        </Table.Td>
                                    </Table.Tr>
                                ))}
                            </Table.Tbody>
                        </Table>
                    </Table.ScrollContainer>
                ) : (
                    <Box ta="center" py="xl">
                        <Text c="dimmed">Belum ada jadwal kuliah yang terdaftar</Text>
                    </Box>
                )}
            </Card>
        </Container>
    )
}
