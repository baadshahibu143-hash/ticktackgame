import React, { useEffect, useState } from "react";
import {
    Text,
    View,
    StyleSheet,
    Image,
    TouchableOpacity,
    FlatList,
    Pressable,
    Alert,
    TextInput,
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";
import Button from "../../components/Button";
import Snackbar from "react-native-snackbar";
import Icon from "../../components/Icons";
import firestore from "@react-native-firebase/firestore";
import auth from "@react-native-firebase/auth";
import { useRoute } from "@react-navigation/native";
import { createGameRoom, joinGameRoom } from "../firebase/gameService";


const Game = () => {

    const route = useRoute<any>();
    const { roomId: paramRoomId, isHost = false } = route.params || {};


    const [roomId, setRoomId] = useState(paramRoomId || "");
    const [gameData, setGameData] = useState<any>(null);
    const [isCross, setIsCross] = useState<boolean>(false);
    const [gameWinner, setGameWinner] = useState<string>("");
    const [gameState, setGameState] = useState<string[]>(new Array(9).fill("empty"));
    const [turn, setTurn] = useState<string | null>(null);


    const handleCreateRoom = async () => {
        const user = auth().currentUser;

        if (!user) {
            Alert.alert("Error", "You must be logged in to create a room.");
            return;
        }

        try {
            const id = await createGameRoom(user.uid, user.email || "Host");
            setRoomId(id);
            Alert.alert("Room Created", `Share this Room ID with your friend: ${id}`);
        } catch (err: any) {
            Alert.alert("Error", err.message);
        }
    };


    const handleJoinRoom = async (id: string) => {
        const user = auth().currentUser;

        if (!user) {
            Alert.alert("Error", "You must be logged in to join a room.");
            return;
        }
        try {
            await joinGameRoom(id, user.uid, user.email || "Guest");
            setRoomId(id);
            Alert.alert("Success", "You have joined the game!");
        } catch (error: any) {
            Alert.alert("Error", error.message);
        }
    };


    useEffect(() => {
        if (!roomId) return;

        const unsubscribe = firestore()
            .collection("gameRooms")
            .doc(roomId)
            .onSnapshot((doc) => {
                if (doc.exists()) {
                    const data = doc.data();
                    if (data?.board) { setGameState(data.board); }
                    if (data?.turn) { setTurn(data.turn); }


                }
            });

        return () => unsubscribe();
    }, [roomId]);


    const reloadGame = () => {
        setIsCross(false);
        setGameWinner("");
        setGameState(new Array(9).fill("empty"));
    };


    useEffect(() => {
        if (gameWinner) {
            Snackbar.show({
                text: gameWinner,
                backgroundColor: "#000",
                textColor: "#fff",
                duration: Snackbar.LENGTH_SHORT,
            });
        }
    }, [gameWinner]);


    const checkWinner = async (board: string[]) => {
        const user = auth().currentUser;
        if (!user) return;

        const roomRef = firestore().collection("gameRooms").doc(roomId);
        const doc = await roomRef.get();
        const data = doc.data();
        if (!data) return;

        const circlePlayer = data.players.host.uid;
        const crossPlayer = data.players.guest?.uid;

        const winningPatterns = [
            [0, 1, 2],
            [3, 4, 5],
            [6, 7, 8],
            [0, 3, 6],
            [1, 4, 7],
            [2, 5, 8],
            [0, 4, 8],
            [2, 4, 6],
        ];

        for (let [a, b, c] of winningPatterns) {
            if (
                board[a] !== "empty" &&
                board[a] === board[b] &&
                board[a] === board[c]
            ) {
                let winnerUid =
                    board[a] === "circle" ? circlePlayer : crossPlayer;

                if (winnerUid === user.uid) {
                    setGameWinner(" You win!");
                } else {
                    setGameWinner("Opponent wins!");
                }
                return;
            }
        }

        if (!board.includes("empty")) {
            setGameWinner("It's a draw!");
        }
    };



    const onChangeItem = async (index: number) => {
        if (!roomId) return;

        const user = auth().currentUser;
        if (!user) return;

        const roomRef = firestore().collection("gameRooms").doc(roomId);
        const doc = await roomRef.get();
        const data = doc.data();

        if (!data) return;
        if (gameWinner) {
            return Snackbar.show({
                text: gameWinner,
                backgroundColor: "#000",
                textColor: "#fff",
            });
        }


        if (data.turn !== user.uid) {
            return Snackbar.show({
                text: "Wait for your turn!",
                backgroundColor: "#000",
                textColor: "#fff",
            });
        }

        const newBoard = [...data.board];

        if (newBoard[index] === "empty") {

            const isHost = data.players.host.uid === user.uid;
            newBoard[index] = isHost ? "circle" : "cross";


            const nextTurn =
                data.turn === data.players.host.uid
                    ? data.players.guest.uid
                    : data.players.host.uid;


            await roomRef.update({
                board: newBoard,
                turn: nextTurn,
            });


            checkWinner(newBoard);
        } else {
            Snackbar.show({
                text: "Position already filled",
                backgroundColor: "#000",
                textColor: "#fff",
            });
        }
    };


    return (
        <SafeAreaView style={styles.mainContainer}>
            <LinearGradient
                colors={["#3498db", "#ffffff"]}
                style={styles.linearContainer}
            >
                <View style={styles.container}>

                    <View
                        style={{
                            flexDirection: "row",
                            alignSelf: "flex-end",
                            gap: 10,
                            padding: 10,
                        }}
                    >
                        <TouchableOpacity>
                            <Image
                                style={{ width: 20, height: 25, tintColor: "#fff" }}
                                source={require("../../assets/images/Search.png")}
                                resizeMode="center"
                            />
                        </TouchableOpacity>

                        <TouchableOpacity
                            onPress={() => navigation.navigate("Friends")}
                        >
                            <Image
                                style={{ width: 32, height: 32, tintColor: "#19689cff" }}
                                source={require("../../assets/images/Friends.png")}
                                resizeMode="center"
                            />
                        </TouchableOpacity>

                        <TouchableOpacity>
                            <Image
                                style={{ width: 20, height: 25, tintColor: "#19689cff" }}
                                source={require("../../assets/images/Logout.png")}
                                resizeMode="center"
                            />
                        </TouchableOpacity>
                    </View>


                    <View style={{ alignSelf: "center", gap: 20 }}>
                        <Button btnLable={"Player1"} press={undefined} />
                    </View>

                    <Text
                        style={{
                            color: "#19689cff",
                            fontSize: 16,
                            marginBottom: 10,
                            alignSelf: "center",
                        }}
                    >
                        {turn === auth().currentUser?.uid ? " Your turn!" : " Opponent`s turn..."}
                    </Text>


                    <FlatList
                        numColumns={3}
                        data={gameState}
                        style={styles.grid}
                        keyExtractor={(_, index) => index.toString()}
                        renderItem={({ item, index }) => (
                            <Pressable
                                key={index}
                                style={styles.card}
                                onPress={() => onChangeItem(index)}
                            >
                                <Icon name={item} />
                            </Pressable>
                        )}
                    />


                    <Pressable onPress={reloadGame} style={styles.reloadButton}>
                        <Text style={styles.reloadText}>
                            {isCross ? "Start New Game" : "Reload the Game"}
                        </Text>
                    </Pressable>


                    <View style={{ alignItems: "center", marginVertical: 20 }}>
                        <TouchableOpacity
                            onPress={handleCreateRoom}
                            style={styles.createRoomBtn}
                        >
                            <Text style={styles.btnText}>Create Room</Text>
                        </TouchableOpacity>

                        <TextInput
                            placeholder="Enter Room ID to Join"
                            placeholderTextColor="#237fbdff"
                            value={roomId}
                            onChangeText={setRoomId}
                            style={styles.roomInput}
                        />

                        <TouchableOpacity
                            onPress={() => handleJoinRoom(roomId)}
                            style={styles.joinRoomBtn}
                        >
                            <Text style={styles.btnText}>Join Room</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </LinearGradient>
        </SafeAreaView>
    );
};


const styles = StyleSheet.create({
    mainContainer: {
        flex: 1,
        backgroundColor: "#3498db",
    },
    linearContainer: {
        flex: 1,
    },
    container: {
        justifyContent: "center",
        gap: 25,
        alignContent: "flex-start",
    },
    grid: {
        margin: 20,
        alignSelf: "center",
    },
    card: {
        height: 100,
        width: 100,
        alignItems: "center",
        justifyContent: "center",
        borderWidth: 1,
        borderColor: "#333",
    },
    reloadButton: {
        margin: 20,
        height: 50,
        width: 160,
        justifyContent: "center",
        alignSelf: "center",
    },
    reloadText: {
        color: "#018feeff",
        fontSize: 16,
        textAlign: "center",
    },
    createRoomBtn: {
        backgroundColor: "#237fbdff",
        padding: 10,
        borderRadius: 8,
        marginBottom: 10,
    },
    joinRoomBtn: {
        backgroundColor: "#19689cff",
        padding: 10,
        borderRadius: 8,
    },
    roomInput: {
        borderWidth: 1,
        borderColor: "#237fbdff",
        width: 200,
        textAlign: "center",
        color: "#000",
        marginBottom: 10,
        borderRadius: 8,
        padding: 5,
    },
    btnText: {
        color: "#fff",
        fontWeight: "bold",
    },
});

export default Game;
