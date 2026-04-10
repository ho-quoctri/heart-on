import React, { useState, useRef } from "react";
import {
    StyleSheet,
    View,
    Text,
    Image,
    Pressable,
    Dimensions,
    FlatList,
    ScrollView,
} from "react-native";
import Swiper from "react-native-deck-swiper";
import {
    RotateCcw,
    X,
    Flame,
    Heart,
    MapPin,
    Settings2,
    Home,
    MessageSquare,
    Bell,
    User as UserIcon,
    ChevronRight,
    Lock,
    ShieldCheck,
    Languages,
    HelpCircle,
    Phone,
    Trash2,
    LogOut,
} from "lucide-react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { USERS } from "@/data/mockUser";
import { useProfileStore } from "@/store/useProfileStore"; // Đảm bảo đúng đường dẫn store

const { width, height } = Dimensions.get("window");

export function HomeScreen({ onLogout }: { onLogout: () => void }) {
    const { profile } = useProfileStore();
    const [cardIndex, setCardIndex] = useState(0);
    const [likedUsers, setLikedUsers] = useState<any[]>([]);
    const [activeTab, setActiveTab] = useState<"for_you" | "liked">("for_you");
    const [currentMainTab, setCurrentMainTab] = useState<
        "home" | "chat" | "notif" | "profile"
    >("home");
    const swiperRef = useRef<any>(null);

    const handleLike = (index: number) => {
        const user = USERS[index];
        if (user && !likedUsers.find((u) => u.id === user.id)) {
            setLikedUsers((prev) => [user, ...prev]);
        }
    };

    // --- Sub-Components for Profile ---
    const MenuItem = ({
        icon: Icon,
        title,
        color = "#0F172A",
        isLast = false,
        onPress,
    }: any) => (
        <Pressable
            style={[styles.menuItem, isLast && { borderBottomWidth: 0 }]}
            onPress={onPress}
        >
            <View style={styles.menuLeft}>
                <Icon color={color} size={22} strokeWidth={1.5} />
                <Text style={[styles.menuText, { color }]}>{title}</Text>
            </View>
            <ChevronRight color="#CBD5E1" size={20} />
        </Pressable>
    );
    // const defaultAvatar = require("../../assets/images/avatar-default.png");
    // const hasPhoto = profile.photos && profile.photos.length > 0;
    // const imageSource = hasPhoto ? { uri: profile.photos[0] } : defaultAvatar;
    const renderProfileContent = () => {
        return (
            <ScrollView
                style={styles.profileContainer}
                showsVerticalScrollIndicator={false}
            >
                <View style={styles.profileHeader}>
                    <Image
                        source={require("../../assets/images/avatar-default.png")}
                        style={styles.avatar}
                    />
                    <View style={styles.headerInfo}>
                        <Text style={styles.profileNameText}>
                            {profile.name || "Bich Ngoc"},{" "}
                            {profile.birthday.year
                                ? 2026 - parseInt(profile.birthday.year)
                                : 21}
                        </Text>
                        <Text style={styles.locationText}>DaNang</Text>
                    </View>
                    <ChevronRight color="#000" size={24} />
                </View>

                <View style={styles.upgradeCard}>
                    <View style={styles.upgradeHeader}>
                        <Text style={styles.upgradeTitle}>
                            Upgrade to Heart On
                        </Text>
                        <View style={styles.proBadge}>
                            <Text style={styles.proText}>Pro</Text>
                        </View>
                    </View>
                    <Text style={styles.upgradeSubtitle}>
                        Unlock all your likes with Premium!
                    </Text>
                    <Pressable style={styles.upgradeBtn}>
                        <Text style={styles.upgradeBtnText}>Upgrade</Text>
                    </Pressable>
                </View>

                <View style={styles.section}>
                    <MenuItem icon={Lock} title="Change Password" />
                    <MenuItem
                        icon={ShieldCheck}
                        title="Verify profile"
                        isLast={true}
                    />
                </View>
                <View style={styles.section}>
                    <MenuItem icon={Languages} title="Language" />
                    <MenuItem icon={Bell} title="Notifications" />
                    <MenuItem icon={HelpCircle} title="Help Center" />
                    <MenuItem icon={Phone} title="Contact Us" isLast={true} />
                </View>
                <View style={styles.section}>
                    <MenuItem
                        icon={Trash2}
                        title="Delete Account"
                        color="#FF6D00"
                        isLast={true}
                    />
                </View>
                <View style={styles.section}>
                    <MenuItem
                        icon={LogOut}
                        title="Log Out"
                        isLast={true}
                        onPress={onLogout}
                    />
                </View>
                <View style={{ height: 100 }} />
            </ScrollView>
        );
    };

    const renderCard = (card: (typeof USERS)[0]) => {
        if (!card) return null;
        return (
            <View style={styles.card}>
                <Image source={{ uri: card.image }} style={styles.image} />
                <View style={styles.overlay}>
                    <View style={styles.topPagination}>
                        <View style={[styles.dot, styles.dotActive]} />
                        <View style={styles.dot} />
                        <View style={styles.dot} />
                        <View style={styles.dot} />
                    </View>
                    <Pressable style={styles.settingsBtn}>
                        <Settings2 color="white" size={22} />
                    </Pressable>
                    <View style={styles.cardBottomContent}>
                        <View style={styles.infoTextWrapper}>
                            <Text style={styles.nameText}>
                                {card.name}, {card.age}
                            </Text>
                            <Text style={styles.genderText}>{card.gender}</Text>
                        </View>
                        <View style={styles.cardActions}>
                            <Pressable
                                style={styles.actionCircleSmall}
                                onPress={() => swiperRef.current.swipeBack()}
                            >
                                <RotateCcw color="#94A3B8" size={24} />
                            </Pressable>
                            <Pressable
                                style={styles.actionCircleSmall}
                                onPress={() => swiperRef.current.swipeLeft()}
                            >
                                <X color="#94A3B8" size={28} strokeWidth={3} />
                            </Pressable>
                            <Pressable
                                style={[
                                    styles.actionCircleLarge,
                                    styles.fireBtn,
                                ]}
                                onPress={() => swiperRef.current.swipeRight()}
                            >
                                <Flame color="white" size={30} fill="white" />
                            </Pressable>
                            <Pressable
                                style={[
                                    styles.actionCircleLarge,
                                    styles.heartBtn,
                                ]}
                                onPress={() => swiperRef.current.swipeRight()}
                            >
                                <Heart color="white" size={30} fill="white" />
                            </Pressable>
                        </View>
                    </View>
                </View>
            </View>
        );
    };

    return (
        <SafeAreaView style={styles.container}>
            {currentMainTab === "home" ? (
                <>
                    <View style={styles.tabHeader}>
                        <Pressable
                            style={[
                                styles.tab,
                                activeTab === "for_you" && styles.activeTab,
                            ]}
                            onPress={() => setActiveTab("for_you")}
                        >
                            <Text
                                style={[
                                    styles.tabText,
                                    activeTab === "for_you" &&
                                        styles.activeTabText,
                                ]}
                            >
                                For you
                            </Text>
                        </Pressable>
                        <Pressable
                            style={[
                                styles.tab,
                                activeTab === "liked" && styles.activeTab,
                            ]}
                            onPress={() => setActiveTab("liked")}
                        >
                            <Text
                                style={[
                                    styles.tabText,
                                    activeTab === "liked" &&
                                        styles.activeTabText,
                                ]}
                            >
                                Liked You ({likedUsers.length})
                            </Text>
                        </Pressable>
                    </View>
                    <View style={styles.contentArea}>
                        {activeTab === "for_you" ? (
                            <Swiper
                                ref={swiperRef}
                                cards={USERS}
                                renderCard={renderCard}
                                onSwipedRight={handleLike}
                                onSwiped={(index) => setCardIndex(index + 1)}
                                cardIndex={cardIndex}
                                backgroundColor={"transparent"}
                                stackSize={3}
                                disableTopSwipe
                                disableBottomSwipe
                                animateCardOpacity
                            />
                        ) : (
                            <FlatList
                                data={likedUsers}
                                renderItem={({ item }) => (
                                    <View style={styles.likedCard}>
                                        <Image
                                            source={{ uri: item.image }}
                                            style={styles.likedImage}
                                        />
                                        <View style={styles.likedInfo}>
                                            <Text
                                                style={styles.likedName}
                                                numberOfLines={1}
                                            >
                                                {item.name}, {item.age}
                                            </Text>
                                            <View style={styles.matchBadge}>
                                                <Heart
                                                    size={10}
                                                    color="white"
                                                    fill="white"
                                                />
                                                <Text style={styles.matchText}>
                                                    98%
                                                </Text>
                                            </View>
                                        </View>
                                    </View>
                                )}
                                keyExtractor={(item) => item.id}
                                numColumns={2}
                                contentContainerStyle={styles.likedList}
                                columnWrapperStyle={styles.likedRow}
                                ListEmptyComponent={
                                    <Text style={styles.emptyText}>
                                        Chưa có ai trong danh sách yêu thích.
                                    </Text>
                                }
                            />
                        )}
                    </View>
                </>
            ) : currentMainTab === "profile" ? (
                renderProfileContent()
            ) : (
                <View style={styles.center}>
                    <Text>Tính năng Chat & Notification đang phát triển</Text>
                </View>
            )}

            <View style={styles.bottomTabBar}>
                <Pressable onPress={() => setCurrentMainTab("home")}>
                    <Home
                        color={
                            currentMainTab === "home" ? "#FF6D00" : "#CBD5E1"
                        }
                        size={28}
                    />
                </Pressable>
                <Pressable onPress={() => setCurrentMainTab("chat")}>
                    <MessageSquare
                        color={
                            currentMainTab === "chat" ? "#FF6D00" : "#CBD5E1"
                        }
                        size={28}
                    />
                </Pressable>
                <Pressable onPress={() => setCurrentMainTab("notif")}>
                    <Bell
                        color={
                            currentMainTab === "notif" ? "#FF6D00" : "#CBD5E1"
                        }
                        size={28}
                    />
                </Pressable>
                <Pressable onPress={() => setCurrentMainTab("profile")}>
                    <UserIcon
                        color={
                            currentMainTab === "profile" ? "#FF6D00" : "#CBD5E1"
                        }
                        size={28}
                    />
                </Pressable>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "#FFFFFF" },
    center: { flex: 1, justifyContent: "center", alignItems: "center" },
    tabHeader: {
        flexDirection: "row",
        backgroundColor: "#F1F5F9",
        marginHorizontal: 20,
        borderRadius: 16,
        padding: 4,
        marginTop: 10,
        zIndex: 10,
    },
    tab: {
        flex: 1,
        paddingVertical: 12,
        alignItems: "center",
        borderRadius: 14,
    },
    activeTab: { backgroundColor: "#FF6D00" },
    tabText: { fontWeight: "700", color: "#94A3B8" },
    activeTabText: { color: "#FFF" },
    contentArea: { flex: 1 },
    card: {
        height: height * 0.75,
        borderRadius: 25,
        overflow: "hidden",
        backgroundColor: "white",
        elevation: 8,
        marginHorizontal: 10,
    },
    image: { width: "100%", height: "100%" },
    overlay: {
        ...StyleSheet.absoluteFillObject,
        justifyContent: "space-between",
        padding: 20,
        backgroundColor: "rgba(0,0,0,0.1)",
    },
    topPagination: {
        flexDirection: "row",
        justifyContent: "center",
        gap: 6,
        marginTop: 10,
    },
    dot: {
        width: 6,
        height: 6,
        borderRadius: 3,
        backgroundColor: "rgba(255,255,255,0.4)",
    },
    dotActive: { backgroundColor: "#FF6D00", width: 14 },
    settingsBtn: { position: "absolute", top: 25, right: 20 },
    cardBottomContent: {
        backgroundColor: "rgba(0,0,0,0.5)",
        marginHorizontal: -20,
        marginBottom: -20,
        padding: 20,
        paddingBottom: 30,
    },
    infoTextWrapper: { marginBottom: 20 },
    nameText: { fontSize: 28, fontWeight: "800", color: "white" },
    genderText: { fontSize: 16, color: "white", opacity: 0.9 },
    cardActions: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },
    actionCircleSmall: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: "rgba(255,255,255,0.2)",
        justifyContent: "center",
        alignItems: "center",
    },
    actionCircleLarge: {
        width: 60,
        height: 60,
        borderRadius: 30,
        justifyContent: "center",
        alignItems: "center",
    },
    fireBtn: { backgroundColor: "#FF6D00" },
    heartBtn: { backgroundColor: "#FACC15" },
    likedList: { padding: 15, paddingBottom: 100 },
    likedRow: { justifyContent: "space-between" },
    likedCard: {
        width: (width - 50) / 2,
        height: 240,
        borderRadius: 20,
        marginBottom: 20,
        overflow: "hidden",
        backgroundColor: "#F8FAFF",
    },
    likedImage: { width: "100%", height: "100%" },
    likedInfo: {
        position: "absolute",
        bottom: 0,
        width: "100%",
        padding: 12,
        backgroundColor: "rgba(0,0,0,0.3)",
    },
    likedName: { color: "white", fontWeight: "700", fontSize: 14 },
    matchBadge: {
        flexDirection: "row",
        alignItems: "center",
        gap: 4,
        marginTop: 4,
    },
    matchText: { color: "white", fontSize: 11, fontWeight: "600" },
    emptyText: { textAlign: "center", marginTop: 50, color: "#94A3B8" },
    bottomTabBar: {
        flexDirection: "row",
        height: 80,
        backgroundColor: "#FFF",
        borderTopWidth: 1,
        borderTopColor: "#F1F5F9",
        justifyContent: "space-around",
        alignItems: "center",
        paddingBottom: 20,
    },

    // Profile Styles
    profileContainer: { flex: 1, paddingHorizontal: 20 },
    profileHeader: {
        flexDirection: "row",
        alignItems: "center",
        marginTop: 20,
        marginBottom: 25,
    },
    avatar: { width: 70, height: 70, borderRadius: 35 },
    headerInfo: { flex: 1, marginLeft: 15 },
    profileNameText: { fontSize: 22, fontWeight: "800", color: "#FF6D00" },
    locationText: { fontSize: 14, color: "#64748B", marginTop: 2 },
    upgradeCard: {
        backgroundColor: "#FFF5ED",
        borderRadius: 20,
        padding: 20,
        borderWidth: 1,
        borderColor: "#FFD8B8",
        marginBottom: 25,
    },
    upgradeHeader: { flexDirection: "row", alignItems: "center" },
    upgradeTitle: { fontSize: 20, fontWeight: "700", color: "#FF6D00" },
    proBadge: {
        backgroundColor: "#FF6D00",
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 6,
        marginLeft: 8,
    },
    proText: { color: "white", fontSize: 14, fontWeight: "800" },
    upgradeSubtitle: { color: "#64748B", marginTop: 8, fontSize: 15 },
    upgradeBtn: {
        backgroundColor: "#FF9800",
        height: 55,
        borderRadius: 15,
        justifyContent: "center",
        alignItems: "center",
        marginTop: 20,
        elevation: 5,
    },
    upgradeBtnText: { color: "white", fontSize: 18, fontWeight: "700" },
    section: {
        borderWidth: 1,
        borderColor: "#F1F5F9",
        borderRadius: 16,
        marginBottom: 20,
        overflow: "hidden",
    },
    menuItem: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        padding: 16,
        borderBottomWidth: 1,
        borderBottomColor: "#F1F5F9",
    },
    menuLeft: { flexDirection: "row", alignItems: "center" },
    menuText: { marginLeft: 12, fontSize: 16, fontWeight: "600" },
});
