/* Per-city look: tile palette and background scene recipe (used by the reference sheets). */
window.THEMES = [
  { id: 'khartoum', top: 'grass', topC: ['#EBC57E', '#5FAE3A'], fill: 'layers', fillC: ['#C9894B', '#B67741', '#D79B5C'], block: 'stone', blockC: ['#D9C9A8', '#9C8A6A'], plat: 'palm', boxC: ['#E2B33C', '#19A89F', '#D8483B'],
    sky: ['#5FB4EA', '#BDE3F5', '#FBE6C2'], sun: 'sun', far: 'skyline', farC: '#A9C6D6', water: ['#8FD2EA', '#2F86D6'], mid: ['palms', 'houses', 'awnings', 'boats', 'bridge'] },
  { id: 'omdurman', top: 'plaster', topC: ['#E8C99A', '#C98E4E'], fill: 'bricks', fillC: ['#C98A55', '#A9683A', '#DDA36A'], block: 'brick', blockC: ['#B9663C', '#8C4A28'], plat: 'plank', boxC: ['#C0392B', '#2B3F8C', '#E2B33C'],
    sky: ['#F2B25C', '#F8D79A', '#FCEBC8'], sun: 'sun', far: 'domes', farC: '#D9B48A', water: ['#6FB5D8', '#3D8DBA'], mid: ['houses', 'awnings', 'fabrics', 'lanterns', 'drums'] },
  { id: 'portsudan', top: 'beach', topC: ['#F6E7C6', '#F08A7A'], fill: 'stones', fillC: ['#E4C9B0', '#D2A88C', '#F0DCC8'], block: 'coral', blockC: ['#EBCFBF', '#C9967E'], plat: 'pier', boxC: ['#3FB8C4', '#F6F1E7', '#E8705A'],
    sky: ['#3FA3E8', '#9ED8F5', '#E6F6FC'], sun: 'sun', far: 'redhills', farC: '#D8A98A', water: ['#3FD0D8', '#137FB5'], mid: ['dhows', 'lighthouse', 'corals', 'palms', 'houses'] },
  { id: 'kassala', top: 'grass', topC: ['#7FBF4E', '#4C9A2F'], fill: 'stones', fillC: ['#A88E7C', '#8A7262', '#C2A896'], block: 'granite', blockC: ['#B89B88', '#7E6656'], plat: 'rope', boxC: ['#E8873A', '#3E9A55', '#F2D24B'],
    sky: ['#F4B860', '#F7D9A0', '#FBEBD0'], sun: 'sun', far: 'granite', farC: '#C49478', water: ['#8ED6F0', '#4BA8D8'], mid: ['falls', 'houses', 'trees', 'ropebridge', 'gardens'] },
  { id: 'dongola', top: 'sand', topC: ['#F2CE86', '#D9A85A'], fill: 'layers', fillC: ['#E0B26C', '#C9964E', '#EBC47F'], block: 'temple', blockC: ['#E2C28C', '#B08A52'], plat: 'slab', boxC: ['#2E7FC1', '#F08A24', '#F6E7C6'],
    sky: ['#F59A5A', '#F9C98C', '#FCE3B8'], sun: 'lowsun', far: 'cliffs', farC: '#D69A72', water: ['#7FD0E0', '#3D9DBF'], mid: ['nubian', 'temple', 'palms', 'boats', 'dunes'] },
  { id: 'madani', top: 'lush', topC: ['#6CC24A', '#3F9A2E'], fill: 'soil', fillC: ['#7A5232', '#61401F', '#8C6440'], block: 'irrig', blockC: ['#C8A47A', '#8E6E4A'], plat: 'lily', boxC: ['#F2C230', '#3E9A55', '#E86A3A'],
    sky: ['#7EC8F0', '#C6EAF8', '#FBF0CF'], sun: 'sun', far: 'fields', farC: '#9CCB7A', water: ['#7FE0D8', '#2FA7B5'], mid: ['waterwheel', 'orchard', 'canals', 'crops', 'palms'] },
  { id: 'elobeid', top: 'savanna', topC: ['#E3A35C', '#B9A24A'], fill: 'layers', fillC: ['#C9743E', '#A95B2C', '#D98C52'], block: 'stone', blockC: ['#B9967A', '#7E6252'], plat: 'tower', boxC: ['#F08A24', '#2B3F8C', '#F6E7C6'],
    sky: ['#14244D', '#2B3F7A', '#5C5A8A'], sun: 'moon', far: 'dunes', farC: '#B4784E', water: null, mid: ['acacia', 'camels', 'towers', 'flags', 'dunes'] },
  { id: 'nyala', top: 'moss', topC: ['#6DBE45', '#3F8F2E'], fill: 'stones', fillC: ['#B5582F', '#954524', '#C96B3E'], block: 'mossy', blockC: ['#A65A36', '#6E3A20'], plat: 'leaf', boxC: ['#3E9A55', '#C0392B', '#F2C230'],
    sky: ['#9CC9C0', '#CFE5D8', '#EAF2E0'], sun: 'none', far: 'jungle', farC: '#7FA98A', water: ['#8ED6D0', '#3A9A9A'], mid: ['bigtrees', 'falls', 'vines', 'birds', 'rain'] },
  { id: 'atbara', top: 'metal', topC: ['#8E8A84', '#5E5A55'], fill: 'bricks', fillC: ['#9C5A3C', '#7A4430', '#B06A48'], block: 'crate', blockC: ['#7A6A5A', '#4E4236'], plat: 'girder', boxC: ['#C9853A', '#2F5F9A', '#E2B33C'],
    sky: ['#E8823C', '#F5B062', '#FBD9A0'], sun: 'lowsun', far: 'factory', farC: '#B07A5A', water: null, mid: ['railbridge', 'train', 'gears', 'chimneys', 'cranes'] },
  { id: 'suakin', top: 'pave', topC: ['#E9E1D2', '#B8AE9C'], fill: 'stones', fillC: ['#D8CDB8', '#BBAE96', '#E6DCCB'], block: 'coralcut', blockC: ['#E2D6C2', '#A8987C'], plat: 'balcony', boxC: ['#B8323A', '#E2B33C', '#2B3F6B'],
    sky: ['#0E1838', '#26305E', '#5B4A78'], sun: 'redmoon', far: 'ruins', farC: '#4E4A6E', water: ['#3E6FA8', '#1A3360'], mid: ['coralhouses', 'lighthouse', 'lanterns', 'dhows', 'mist'] }
];
