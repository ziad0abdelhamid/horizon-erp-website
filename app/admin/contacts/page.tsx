"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
    Mail,
    MessageSquare,
    Search,
    Trash2,
    Eye,
    EyeOff,
    Download,
    AlertCircle,
    CheckCircle,
    Clock,
    Phone,
    Building2,
} from "lucide-react";
import { supabase, contactAPI } from "@/lib/supabase";

interface Contact {
    id: string;
    name: string;
    businessName: string;
    email: string;
    phone: string;
    message: string;
    isRead: boolean;
    replied: boolean;
    createdAt: string;
}

export default function AdminContacts() {
    const [contacts, setContacts] = useState<Contact[]>([]);
    const [filteredContacts, setFilteredContacts] = useState<Contact[]>([]);
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedContact, setSelectedContact] = useState<Contact | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState("");
    const [filterStatus, setFilterStatus] = useState<"all" | "unread" | "replied">(
        "all"
    );
    const [stats, setStats] = useState({
        total: 0,
        unread: 0,
        replied: 0,
    });

    useEffect(() => {
        fetchContacts();
    }, []);

    useEffect(() => {
        filterContacts();
    }, [contacts, searchQuery, filterStatus]);

    const fetchContacts = async () => {
        try {
            setIsLoading(true);
            const { data, error } = await supabase
                .from("contact")
                .select("*")
                .order("createdat", { ascending: false });

            if (error) throw new Error(error.message);

            const contacts = data || [];
            setContacts(contacts);

            // Calculate stats
            setStats({
                total: contacts.length,
                unread: contacts.filter((c: Contact) => !c.isRead).length,
                replied: contacts.filter((c: Contact) => c.replied).length,
            });
        } catch (err) {
            setError(
                err instanceof Error ? err.message : "Failed to load contacts"
            );
        } finally {
            setIsLoading(false);
        }
    };

    const filterContacts = () => {
        let filtered = contacts;

        // Filter by status
        if (filterStatus === "unread") {
            filtered = filtered.filter((c) => !c.isRead);
        } else if (filterStatus === "replied") {
            filtered = filtered.filter((c) => c.replied);
        }

        // Filter by search
        if (searchQuery) {
            const query = searchQuery.toLowerCase();
            filtered = filtered.filter(
                (c) =>
                    c.name.toLowerCase().includes(query) ||
                    c.email.toLowerCase().includes(query) ||
                    c.businessName.toLowerCase().includes(query)
            );
        }

        setFilteredContacts(filtered);
    };

    const handleMarkAsRead = async (id: string, currentStatus: boolean) => {
        try {
            const { data, error } = await supabase
                .from("contact")
                .update({ isRead: !currentStatus })
                .eq("id", id)
                .select()
                .single();

            if (error) throw error;

            setContacts((prev) =>
                prev.map((c) => (c.id === id ? { ...c, isRead: !c.isRead } : c))
            );
            if (selectedContact?.id === id) {
                setSelectedContact({ ...selectedContact, isRead: !currentStatus });
            }
        } catch (err) {
            console.error("Failed to update contact:", err);
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm("Are you sure you want to delete this contact?")) return;

        try {
            const { error } = await supabase
                .from("contact")
                .delete()
                .eq("id", id);

            if (error) throw error;

            setContacts((prev) => prev.filter((c) => c.id !== id));
            if (selectedContact?.id === id) {
                setSelectedContact(null);
            }
        } catch (err) {
            console.error("Failed to delete contact:", err);
        }
    };

    const handleExportCSV = () => {
        const csv = [
            ["Name", "Business", "Email", "Phone", "Message", "Status", "Date"],
            ...filteredContacts.map((c) => [
                c.name,
                c.businessName,
                c.email,
                c.phone,
                c.message,
                c.replied ? "Replied" : c.isRead ? "Read" : "Unread",
                new Date(c.createdAt).toLocaleDateString(),
            ]),
        ]
            .map((row) => row.map((cell) => `"${cell}"`).join(","))
            .join("\n");

        const blob = new Blob([csv], { type: "text/csv" });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "contacts.csv";
        a.click();
    };

    if (isLoading) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600" />
                    <p className="mt-4 text-gray-600">Loading contacts...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <div className="bg-white border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-4 py-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">
                        Contact Messages
                    </h1>
                    <p className="text-gray-600">
                        Manage incoming contact form submissions and inquiries
                    </p>
                    <button>
                        <a href='/' className="px-4 py-2.5 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors flex items-center justify-center gap-2 m-4">
                            <Building2 size={18} />
                            View Website
                        </a>
                    </button>
                </div>

            </div>

            <div className="max-w-7xl mx-auto px-4 py-8">
                {/* Stats */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="grid md:grid-cols-3 gap-6 mb-8"
                >
                    {[
                        { label: "Total Messages", value: stats.total, icon: Mail, color: "blue" },
                        { label: "Unread", value: stats.unread, icon: AlertCircle, color: "red" },
                        { label: "Replied", value: stats.replied, icon: CheckCircle, color: "green" },
                    ].map((stat, i) => {
                        const Icon = stat.icon;
                        const colorClass = {
                            blue: "bg-blue-50 text-blue-600",
                            red: "bg-red-50 text-red-600",
                            green: "bg-green-50 text-green-600",
                        }[stat.color];

                        return (
                            <div
                                key={i}
                                className="bg-white rounded-lg p-6 border border-gray-200"
                            >
                                <div className={`w-12 h-12 rounded-lg ${colorClass} flex items-center justify-center mb-3`}>
                                    <Icon size={24} />
                                </div>
                                <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                                <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                            </div>
                        );
                    })}
                </motion.div>

                {error && (
                    <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
                        <AlertCircle className="text-red-600 shrink-0 mt-0.5" />
                        <div>
                            <p className="font-semibold text-red-900">Error</p>
                            <p className="text-sm text-red-700">{error}</p>
                        </div>
                    </div>
                )}

                {/* Controls */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="flex flex-col md:flex-row gap-4 mb-8"
                >
                    <div className="flex-1 relative">
                        <Search className="absolute left-3 top-3 text-gray-400" size={20} />
                        <input
                            type="text"
                            placeholder="Search by name, email, or business..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-300 rounded-lg focus:border-purple-500 focus:ring-2 focus:ring-purple-200"
                        />
                    </div>

                    <select
                        value={filterStatus}
                        onChange={(e) => setFilterStatus(e.target.value as any)}
                        className="px-4 py-2.5 bg-white border border-gray-300 rounded-lg focus:border-purple-500 focus:ring-2 focus:ring-purple-200"
                    >
                        <option value="all">All Messages</option>
                        <option value="unread">Unread Only</option>
                        <option value="replied">Replied</option>
                    </select>

                    <button
                        onClick={handleExportCSV}
                        className="px-4 py-2.5 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2"
                    >
                        <Download size={20} />
                        Export CSV
                    </button>
                </motion.div>

                {/* Main Content */}
                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Contact List */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        className="lg:col-span-2"
                    >
                        {filteredContacts.length === 0 ? (
                            <div className="bg-white rounded-lg p-12 text-center border border-gray-200">
                                <Mail size={48} className="mx-auto text-gray-400 mb-4" />
                                <p className="text-gray-600">No messages found</p>
                            </div>
                        ) : (
                            <div className="space-y-3">
                                {filteredContacts.map((contact) => (
                                    <motion.button
                                        key={contact.id}
                                        onClick={() => setSelectedContact(contact)}
                                        whileHover={{ x: 5 }}
                                        className={`w-full text-left p-4 rounded-lg border transition-all ${selectedContact?.id === contact.id
                                            ? "bg-purple-50 border-purple-300"
                                            : "bg-white border-gray-200 hover:border-gray-300"
                                            }`}
                                    >
                                        <div className="flex items-start justify-between mb-2">
                                            <div className="flex-1">
                                                <h3 className="font-semibold text-gray-900">
                                                    {contact.name}
                                                </h3>
                                                <p className="text-sm text-gray-600">
                                                    {contact.businessName}
                                                </p>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                {!contact.isRead && (
                                                    <span className="w-2 h-2 bg-blue-600 rounded-full" />
                                                )}
                                                {contact.replied && (
                                                    <CheckCircle size={16} className="text-green-600" />
                                                )}
                                            </div>
                                        </div>
                                        <p className="text-sm text-gray-700 line-clamp-2 mb-2">
                                            {contact.message}
                                        </p>
                                        <p className="text-xs text-gray-500">
                                            {new Date(contact.createdAt).toLocaleDateString()} at{" "}
                                            {new Date(contact.createdAt).toLocaleTimeString([], {
                                                hour: "2-digit",
                                                minute: "2-digit",
                                            })}
                                        </p>
                                    </motion.button>
                                ))}
                            </div>
                        )}
                    </motion.div>

                    {/* Contact Details */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 }}
                        className="lg:col-span-1"
                    >
                        {selectedContact ? (
                            <div className="bg-white rounded-lg p-6 border border-gray-200 sticky top-4">
                                <div className="flex items-start justify-between mb-6">
                                    <h2 className="text-xl font-bold text-gray-900">Details</h2>
                                    <button
                                        onClick={() => setSelectedContact(null)}
                                        className="text-gray-400 hover:text-gray-600"
                                    >
                                        ✕
                                    </button>
                                </div>

                                {/* Status */}
                                <div className="mb-6 p-3 bg-gray-50 rounded-lg">
                                    <div className="flex items-center justify-between mb-3">
                                        <span className="text-sm font-semibold text-gray-700">
                                            Status
                                        </span>
                                        <button
                                            onClick={() =>
                                                handleMarkAsRead(selectedContact.id, selectedContact.isRead)
                                            }
                                            className="text-sm text-purple-600 hover:text-purple-700"
                                        >
                                            {selectedContact.isRead ? "Mark Unread" : "Mark Read"}
                                        </button>
                                    </div>
                                    <div className="flex gap-2">
                                        <span
                                            className={`px-2 py-1 rounded text-xs font-semibold ${selectedContact.isRead
                                                ? "bg-green-100 text-green-700"
                                                : "bg-blue-100 text-blue-700"
                                                }`}
                                        >
                                            {selectedContact.isRead ? "Read" : "Unread"}
                                        </span>
                                        {selectedContact.replied && (
                                            <span className="px-2 py-1 rounded text-xs font-semibold bg-green-100 text-green-700">
                                                Replied
                                            </span>
                                        )}
                                    </div>
                                </div>

                                {/* Contact Info */}
                                <div className="space-y-4 mb-6">
                                    <div>
                                        <label className="text-xs font-semibold text-gray-600 uppercase">
                                            Name
                                        </label>
                                        <p className="text-gray-900 font-medium">
                                            {selectedContact.name}
                                        </p>
                                    </div>

                                    <div>
                                        <label className="text-xs font-semibold text-gray-600 uppercase">
                                            Business
                                        </label>
                                        <p className="text-gray-900 font-medium">
                                            {selectedContact.businessName}
                                        </p>
                                    </div>

                                    <div>
                                        <label className="text-xs font-semibold text-gray-600 uppercase">
                                            Email
                                        </label>
                                        <a
                                            href={`mailto:${selectedContact.email}`}
                                            className="text-purple-600 hover:text-purple-700 flex items-center gap-2"
                                        >
                                            <Mail size={16} />
                                            {selectedContact.email}
                                        </a>
                                    </div>

                                    <div>
                                        <label className="text-xs font-semibold text-gray-600 uppercase">
                                            Phone
                                        </label>
                                        <a
                                            href={`tel:${selectedContact.phone}`}
                                            className="text-purple-600 hover:text-purple-700 flex items-center gap-2"
                                        >
                                            <Phone size={16} />
                                            {selectedContact.phone}
                                        </a>
                                    </div>

                                    <div>
                                        <label className="text-xs font-semibold text-gray-600 uppercase">
                                            Message
                                        </label>
                                        <p className="text-gray-900 whitespace-pre-wrap bg-gray-50 p-3 rounded-lg text-sm">
                                            {selectedContact.message}
                                        </p>
                                    </div>
                                </div>

                                {/* Actions */}
                                <div className="space-y-2 border-t border-gray-200 p-6 m-6 g-6">
                                    <button
                                        onClick={() =>
                                            window.open(`mailto:${selectedContact.email}`, "_blank")
                                        }
                                        className="w-full px-4 py-2.5 bg-purple-600 m-2 text-white rounded-lg hover:bg-purple-700 transition-colors flex items-center justify-center gap-2"
                                    >
                                        <Mail size={18} />
                                        Send Email
                                    </button>
                                    <button
                                        onClick={() =>
                                            window.open(`https://wa.me/${selectedContact.phone}`, "_blank")
                                        }
                                        className="w-full px-4 py-2.5 bg-green-600 m-2 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center gap-2"
                                    >
                                        <MessageSquare size={18} />
                                        WhatsApp
                                    </button>
                                    <button
                                        onClick={() => handleDelete(selectedContact.id)}
                                        className="w-full px-4 py-2.5 bg-red-50 text-red-600 m-2 hover:bg-red-100 rounded-lg transition-colors flex items-center justify-center gap-2 border border-red-200"
                                    >
                                        <Trash2 size={18} />
                                        Delete
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <div className="bg-white rounded-lg p-6 border border-gray-200 text-center">
                                <MessageSquare size={48} className="mx-auto text-gray-300 mb-3" />
                                <p className="text-gray-600">Select a message to view details</p>
                            </div>
                        )}
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
