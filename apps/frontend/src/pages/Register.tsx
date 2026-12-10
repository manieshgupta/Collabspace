import { useEffect, useRef, useState } from 'react';
import { useRecoilState } from 'recoil';
import { userAtom } from '../atoms/userAtom';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { socketAtom } from '../atoms/socketAtom';
import { WS_SERVER_URL } from '../Globle';
import { ArrowLeft, Moon } from 'lucide-react';
import logoSvg from '../assets/collabspace.svg';
import { SERVER_SLEEP_MESSAGE } from '../utils/serverHealth';

const WS_CONNECT_TIMEOUT_MS = 5000;

const Register = () => {
    const [name, setName] = useState<string>("");
    const [roomId, setRoomId] = useState<string>("");
    const [statusMessage, setStatusMessage] = useState<string | null>(null);

    const parms = useParams();
    const [user, setUser] = useRecoilState(userAtom);
    const [socket, setSocket] = useRecoilState<WebSocket | null>(socketAtom);

    const [loading, setLoading] = useState<boolean>(false);
    const connectTimerRef = useRef<number | null>(null);

    const navigate = useNavigate();

    const clearConnectTimer = () => {
        if (connectTimerRef.current !== null) {
            window.clearTimeout(connectTimerRef.current);
            connectTimerRef.current = null;
        }
    };

    useEffect(() => {
        return () => clearConnectTimer();
    }, []);

    const generateId = () => {
        const id = Math.floor(Math.random() * 100000);
        return id.toString();
    };

    const initializeSocket = () => {
        setStatusMessage(null);
        setLoading(true);
        let GeneratedId = "";
        if (user.id == "") {
            GeneratedId = generateId();
            setUser({
                id: GeneratedId,
                name: name,
                roomId: ""
            });
        }

        if (!socket || socket.readyState === WebSocket.CLOSED) {
            const u = {
                id: user.id == "" ? GeneratedId : user.id,
                name: name
            };
            if (name.trim() == "") {
                alert("Please enter a name to continue");
                setLoading(false);
                return;
            }
            try {
                let joinedRoom = false;
                const ws = new WebSocket(
                    `${WS_SERVER_URL}?roomId=${encodeURIComponent(roomId)}&id=${encodeURIComponent(u.id)}&name=${encodeURIComponent(u.name)}`
                );

                setSocket(ws);

                clearConnectTimer();
                connectTimerRef.current = window.setTimeout(() => {
                    if (!joinedRoom && ws.readyState !== WebSocket.OPEN) {
                        ws.close();
                        setSocket(null);
                        setLoading(false);
                        setStatusMessage(SERVER_SLEEP_MESSAGE);
                    }
                }, WS_CONNECT_TIMEOUT_MS);

                ws.onopen = () => {
                    clearConnectTimer();
                    console.log("Connected to WebSocket");
                };

                ws.onerror = (err) => {
                    clearConnectTimer();
                    console.error("WebSocket connection error:", err);
                    setLoading(false);
                    setSocket(null);
                    setStatusMessage(SERVER_SLEEP_MESSAGE);
                };

                ws.onmessage = (event) => {
                    const data = JSON.parse(event.data);
                    if (data.type == "roomId") {
                        joinedRoom = true;
                        clearConnectTimer();
                        setRoomId(data.roomId);
                        console.log("Room ID : ", data.roomId);
                        setUser({
                            id: user.id == "" ? GeneratedId : user.id,
                            name: name,
                            roomId: data.roomId
                        });

                        setLoading(false);
                        alert(data.message);
                        navigate("/code/" + data.roomId);
                    }
                };

                ws.onclose = () => {
                    clearConnectTimer();
                    console.log("WebSocket connection closed from register page");
                    setLoading(false);
                    if (!joinedRoom) {
                        setSocket(null);
                        setStatusMessage(SERVER_SLEEP_MESSAGE);
                    }
                };
            } catch (err) {
                clearConnectTimer();
                console.error("Failed to open WebSocket connection:", err);
                setLoading(false);
                setSocket(null);
                setStatusMessage(SERVER_SLEEP_MESSAGE);
            }
        } else {
            setLoading(false);
        }
    };

    const handleNewRoom = () => {
        if (!loading)
            initializeSocket();
    };

    const handleJoinRoom = () => {
        if (roomId != "" && roomId.length == 6 && !loading) {
            initializeSocket();
        } else {
            alert("Please enter a room ID to join a room");
        }
    };

    useEffect(() => {
        setRoomId(parms.roomId || "");
    }, [parms.roomId]);

    return (
        <div className="relative flex flex-col items-center justify-center min-h-screen bg-[#070B14] text-white px-4 py-10 overflow-x-hidden">
            {/* Subtle ambient glow matching landing page */}
            <div className="pointer-events-none fixed inset-0 overflow-hidden">
                <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[560px] h-[360px] rounded-full bg-brand-500/15 blur-[120px]" />
                <div className="absolute bottom-0 right-0 w-[360px] h-[360px] rounded-full bg-blue-600/10 blur-[120px]" />
            </div>

            <div className="relative z-10 w-full max-w-md">
                <Link
                    to="/"
                    className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors mb-6 min-h-[44px]"
                >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Back to CollabSpace</span>
                </Link>

                <div className="glass-panel p-6 sm:p-8 rounded-2xl w-full">
                    <div className="flex flex-col items-center text-center mb-6">
                        <div className="flex items-center gap-2.5 mb-3">
                            <img src={logoSvg} alt="CollabSpace" className="w-8 h-8 object-contain" />
                            <span className="font-display font-bold text-xl tracking-tight text-white">
                                CollabSpace
                            </span>
                        </div>
                        <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
                            Open Your Live Room
                        </h1>
                        <p className="text-sm text-slate-400 mt-1.5">
                            Pick a display name to start a new space or join with a 6-digit code.
                        </p>
                    </div>

                    {statusMessage && (
                        <div
                            role="status"
                            aria-live="polite"
                            className="mb-5 flex items-start gap-2.5 p-3.5 rounded-xl bg-amber-500/10 border border-amber-400/30 text-amber-100 text-xs sm:text-sm leading-relaxed"
                        >
                            <Moon className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
                            <span>{statusMessage}</span>
                        </div>
                    )}

                    <label className="block text-xs font-medium text-slate-300 mb-1.5">
                        Your Name
                    </label>
                    <input
                        type="text"
                        placeholder="e.g. Maya"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full px-4 py-3 min-h-[44px] bg-slate-900/80 border border-white/10 rounded-xl text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-400/60 focus:border-brand-400/60 transition duration-200 mb-4"
                    />

                    <label className="block text-xs font-medium text-slate-300 mb-1.5">
                        6-Digit Room Code <span className="text-slate-500">(optional)</span>
                    </label>
                    <input
                        type="number"
                        placeholder="Enter 6-digit code to join a friend"
                        value={roomId}
                        onChange={(e) => setRoomId(e.target.value)}
                        className="w-full px-4 py-3 min-h-[44px] bg-slate-900/80 border border-white/10 rounded-xl text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-400/60 focus:border-brand-400/60 transition duration-200 mb-6 font-mono"
                    />

                    <button
                        disabled={loading}
                        onClick={handleNewRoom}
                        className="w-full min-h-[48px] py-3 px-4 bg-gradient-to-r from-brand-500 to-blue-500 hover:from-brand-400 hover:to-blue-400 text-slate-950 rounded-xl font-semibold shadow-lg shadow-brand-500/20 transition-all duration-200 active:scale-[0.99] disabled:opacity-60"
                    >
                        {loading ? "Connecting to Room..." : "Create New Room"}
                    </button>
                    <button
                        disabled={loading}
                        onClick={handleJoinRoom}
                        className="w-full min-h-[48px] py-3 px-4 bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-xl font-semibold transition-all duration-200 active:scale-[0.99] mt-3 disabled:opacity-60"
                    >
                        Join Existing Room
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Register;
