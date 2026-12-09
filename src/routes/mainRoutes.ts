export const paths = {
    home: '/',
    work: '/work',
    microCanvas: '/work/micro-canvas',
    chatApp: '/work/chat-app',
    aiAgents: '/work/ai-agents',
    theTrip: '/work/the-trip',
    rustyCompanion: '/work/rusty-companion',
    googlePicker: '/work/google-picker',
    resume: '/resume',
    playground: '/playground',
    projects: '/projects',
    demos: '/demos',
    chat: '/chat',
    chatGroup: '/chat/:groupId',
    game: '/game',
}

// Header navigation. The chat and the game are reached from the Demos page and the footer.
export const routeNames = [
    { name: 'Main', path: paths.home },
    { name: 'Work', path: paths.work },
    { name: 'Demos', path: paths.demos },
    { name: 'Résumé', path: paths.resume },
]

export const chatGroupPath = (groupId: string) => `${paths.chat}/${encodeURIComponent(groupId)}`;
