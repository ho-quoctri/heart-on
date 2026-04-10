import React from "react";
import {
    StyleSheet,
    View,
    Text,
    Image,
    Pressable,
    ScrollView,
} from "react-native";
import {
    ChevronRight,
    Lock,
    ShieldCheck,
    Languages,
    Bell,
    HelpCircle,
    Phone,
    Trash2,
    LogOut,
} from "lucide-react-native";
import { useProfileStore } from "@/store/useProfileStore"; // Điều chỉnh đường dẫn store của bạn
export function ProfileScreen({ onLogout }: { onLogout: () => void }) {
    const { profile } = useProfileStore();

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

    return (
        <ScrollView
            style={styles.container}
            showsVerticalScrollIndicator={false}
        >
            {/* User Header */}
            <View style={styles.header}>
               <Image 
                    source={require("../../assets/images/avatar-default.png")} 
                    style={styles.avatar} 
                />
                <View style={styles.headerInfo}>
                    <Text style={styles.nameText}>
                        {profile.name || "Bich Ngoc"},{" "}
                        {2026 - parseInt(profile.birthday.year || "2005")}
                    </Text>
                    <Text style={styles.locationText}>DaNang</Text>
                </View>
                <ChevronRight color="#000" size={24} />
            </View>

            {/* Upgrade Banner */}
            <View style={styles.upgradeCard}>
                <View style={styles.upgradeHeader}>
                    <Text style={styles.upgradeTitle}>Upgrade to Heart On</Text>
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

            {/* Account Section */}
            <View style={styles.section}>
                <MenuItem icon={Lock} title="Change Password" />
                <MenuItem
                    icon={ShieldCheck}
                    title="Verify profile"
                    isLast={true}
                />
            </View>

            {/* Settings Section */}
            <View style={styles.section}>
                <MenuItem icon={Languages} title="Language" />
                <MenuItem icon={Bell} title="Notifications" />
                <MenuItem icon={HelpCircle} title="Help Center" />
                <MenuItem icon={Phone} title="Contact Us" isLast={true} />
            </View>

            {/* Danger Section */}
            <View style={styles.section}>
                <MenuItem
                    icon={Trash2}
                    title="Delete Account"
                    color="#FF6D00"
                    isLast={true}
                />
            </View>

            {/* Logout */}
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
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "#FFFFFF", paddingHorizontal: 20 },
    header: {
        flexDirection: "row",
        alignItems: "center",
        marginTop: 20,
        marginBottom: 25,
    },
    avatar: { width: 70, height: 70, borderRadius: 35 },
    headerInfo: { flex: 1, marginLeft: 15 },
    nameText: { fontSize: 22, fontWeight: "800", color: "#FF6D00" },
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
        // Shadow
        shadowColor: "#FF6D00",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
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
