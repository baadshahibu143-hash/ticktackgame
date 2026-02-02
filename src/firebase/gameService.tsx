import firestore from '@react-native-firebase/firestore';


export const createGameRoom = async (hostUid: string, hostName: string) => {
  const newRoomRef = firestore().collection("gameRooms").doc();

  const roomData = {
    board: Array(9).fill("empty"),
    status: "waiting", 
    players: {
      host: { uid: hostUid, name: hostName },
      guest: null,
    },
    turn: hostUid,
    createdAt: new Date().toISOString(),
  };

  await newRoomRef.set(roomData);
  return newRoomRef.id;
};

export const joinGameRoom = async (roomId: string, guestUid: string, guestName: string) => {
  const roomRef = firestore().collection("gameRooms").doc(roomId);
  const doc = await roomRef.get();

  if (!doc.exists) throw new Error("Room not found or invalid ID");

  const data = doc.data();
  if (!data) throw new Error("Room data missing");
  if (!data.players || !data.players.host) throw new Error("Room data is corrupted");

  if (data.players.guest) {
    throw new Error("Room already has 2 players");
  }

  await roomRef.update({
    "players.guest": { uid: guestUid, name: guestName },
    status: "playing",
  });

  return roomId;
};


export const listenToGame = (roomId:any, onUpdate:any) => {
  return firestore()
    .collection('games')
    .doc(roomId)
    .onSnapshot(doc => {
      if (doc.exists()) onUpdate(doc.data());
    });
};

export const updateBoard = async (roomId:any, newBoard:any) => {
  await firestore().collection('games').doc(roomId).update({
    board: newBoard,
  });
};