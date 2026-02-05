import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
    console.log('🌱 Starting database seed...');

    // Seed News
    const news = await prisma.news.createMany({
        data: [
            {
                title: 'Radio Station Grand Opening',
                slug: 'radio-station-grand-opening',
                content: 'We are excited to announce the grand opening of our radio station! Join us for live music, interviews, and more.',
                excerpt: 'Join us for our grand opening celebration',
                category: 'announcement',
                imageUrl: '/images/news/opening.jpg',
            },
            {
                title: 'New Morning Show Launches',
                slug: 'new-morning-show-launches',
                content: 'Starting next week, tune in to our brand new morning show with host Sarah Johnson.',
                excerpt: 'New morning show with Sarah Johnson',
                category: 'programs',
                imageUrl: '/images/news/morning-show.jpg',
            },
            {
                title: 'Community Event This Weekend',
                slug: 'community-event-this-weekend',
                content: 'Join us this Saturday for a community gathering at Central Park. Live music and entertainment!',
                excerpt: 'Community gathering at Central Park',
                category: 'events',
                imageUrl: '/images/news/community.jpg',
            },
        ],
    });
    console.log(`✅ Created ${news.count} news articles`);

    // Seed Programs
    const programs = await prisma.program.createMany({
        data: [
            {
                name: 'Morning Drive',
                description: 'Start your day with the best music and news',
                host: 'Sarah Johnson',
                dayOfWeek: 'monday',
                startTime: '06:00:00',
                endTime: '09:00:00',
                imageUrl: '/images/programs/morning-drive.jpg',
            },
            {
                name: 'Morning Drive',
                description: 'Start your day with the best music and news',
                host: 'Sarah Johnson',
                dayOfWeek: 'tuesday',
                startTime: '06:00:00',
                endTime: '09:00:00',
                imageUrl: '/images/programs/morning-drive.jpg',
            },
            {
                name: 'Lunch Break',
                description: 'Midday music to energize your lunch',
                host: 'Mike Chen',
                dayOfWeek: 'monday',
                startTime: '12:00:00',
                endTime: '14:00:00',
                imageUrl: '/images/programs/lunch-break.jpg',
            },
            {
                name: 'Evening Jazz',
                description: 'Smooth jazz for your evening commute',
                host: 'Diana Ross',
                dayOfWeek: 'friday',
                startTime: '17:00:00',
                endTime: '19:00:00',
                imageUrl: '/images/programs/evening-jazz.jpg',
            },
            {
                name: 'Weekend Vibes',
                description: 'The best hits for your weekend',
                host: 'Tommy Lee',
                dayOfWeek: 'saturday',
                startTime: '10:00:00',
                endTime: '14:00:00',
                imageUrl: '/images/programs/weekend-vibes.jpg',
            },
        ],
    });
    console.log(`✅ Created ${programs.count} programs`);

    // Seed Rate Cards
    const rateCards = await prisma.rateCard.createMany({
        data: [
            {
                packageName: 'Prime Time Spot - 30s',
                description: '30-second advertisement during peak listening hours (6-9 AM, 5-7 PM)',
                duration: 30,
                timeSlot: 'prime',
                price: 500000,
                currency: 'IDR',
                features: ['Peak hours exposure', 'High listener reach', 'Repeated 5x daily'],
            },
            {
                packageName: 'Regular Spot - 30s',
                description: '30-second advertisement during regular hours',
                duration: 30,
                timeSlot: 'regular',
                price: 300000,
                currency: 'IDR',
                features: ['Good exposure', 'Repeated 3x daily', 'Flexible scheduling'],
            },
            {
                packageName: 'Off-Peak Spot - 30s',
                description: '30-second advertisement during off-peak hours',
                duration: 30,
                timeSlot: 'off-peak',
                price: 150000,
                currency: 'IDR',
                features: ['Budget-friendly', 'Repeated 2x daily', 'Night time slots'],
            },
            {
                packageName: 'Prime Time Spot - 60s',
                description: '60-second advertisement during peak listening hours',
                duration: 60,
                timeSlot: 'prime',
                price: 900000,
                currency: 'IDR',
                features: ['Extended message', 'Peak hours', 'Repeated 5x daily', 'Premium placement'],
            },
            {
                packageName: 'Sponsored Program',
                description: 'Full program sponsorship with mentions',
                duration: 0,
                timeSlot: 'prime',
                price: 5000000,
                currency: 'IDR',
                features: ['Brand integration', 'Multiple mentions', 'Social media promotion', 'Exclusive partnership'],
            },
        ],
    });
    console.log(`✅ Created ${rateCards.count} rate cards`);

    // Seed Metadata History
    const metadata = await prisma.metadataHistory.createMany({
        data: [
            {
                artist: 'The Beatles',
                title: 'Hey Jude',
                album: 'The Beatles 1967-1970',
                duration: 431,
                listeners: 127,
                playedAt: new Date(Date.now() - 3600000), // 1 hour ago
            },
            {
                artist: 'Queen',
                title: 'Bohemian Rhapsody',
                album: 'A Night at the Opera',
                duration: 354,
                listeners: 142,
                playedAt: new Date(Date.now() - 7200000), // 2 hours ago
            },
            {
                artist: 'Pink Floyd',
                title: 'Comfortably Numb',
                album: 'The Wall',
                duration: 382,
                listeners: 135,
                playedAt: new Date(Date.now() - 10800000), // 3 hours ago
            },
        ],
    });
    console.log(`✅ Created ${metadata.count} metadata history records`);

    console.log('🎉 Database seeding completed successfully!');
}

main()
    .catch((e) => {
        console.error('❌ Error seeding database:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
