function px(id: number, w: number, h: number): string {
  return `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=${w}&h=${h}`;
}

export const IMAGES = {
  hero: px(7551181, 800, 450),
  group: px(35270747, 400, 400),
  rohan: px(9271168, 400, 400),
  neighbours: {
    david: px(5864961, 400, 400),
    elena: px(8436544, 400, 400),
    fatima: px(33280336, 400, 400),
    kenji: px(5984430, 400, 400),
    mateo: px(15752222, 400, 400),
    meiling: px(14664508, 400, 400),
  },
  events: {
    ev1: px(9722008, 800, 450),
    ev2: px(36717054, 800, 450),
    ev3: px(6599553, 800, 450),
    ev4: px(27177297, 800, 450),
    'ev-p1': px(8456825, 800, 450),
  } as Record<string, string>,
  listings: {
    l1: px(8456825, 600, 600),
    l2: px(14408187, 600, 600),
    l3: px(30486981, 600, 600),
    l4: px(20728294, 600, 600),
    l5: px(11112745, 600, 600),
  } as Record<string, string>,
  helpers: {
    h1: px(8436544, 400, 400),
    h2: px(16282318, 400, 400),
    h3: px(9607008, 400, 400),
  } as Record<string, string>,
};

export function chatImage(chatId: string): string | undefined {
  if (chatId === 'chat-society') return IMAGES.group;
  const key = chatId.replace('chat-', '');
  return IMAGES.neighbours[key as keyof typeof IMAGES.neighbours];
}
