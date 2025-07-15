import React from 'react';
import { Document, Page, Text, View, Image, StyleSheet } from '@react-pdf/renderer';
import logoimg from '../../assets/logo.jpg'

// Styles
const styles = StyleSheet.create({
    page: {
        padding: 30,
        position: 'relative',
        fontSize: 12,
        display: 'flex',
        flexDirection: 'column',
        gap: 25,
        height: '100%',
    },
    logoContainer: {              // *** UPDATED ***
        alignItems: 'center',
        marginBottom: 10,
    },
    logo: {
        width: 100,
        marginBottom: 5,
    },
    companyName: {               // *** UPDATED ***
        fontSize: 18,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 8,
    },
    heading: {
        fontSize: 16,
        marginBottom: 4,
    },
    infoText: {                  // *** UPDATED ***
        marginBottom: 1,
    },
    table: {
        display: "table",
        width: "auto",
        borderStyle: "solid",
        borderWidth: 1,
        marginVertical: 10
    },
    tableRow: {
        flexDirection: "row"
    },
    tableCol: {
        width: "33.33%",
        borderStyle: "solid",
        borderWidth: 1
    },
    tableCell: {
        margin: 5
    },
    watermark: {
        position: "absolute",
        top: "50%",
        left: "25%",
        fontSize: 68,
        color: "rgba(150,150,150,0.3)",
        transform: "rotate(-45deg)"
    },
    italic: {
        fontStyle: "italic"
    },
    footer: {                   // *** UPDATED ***
        textAlign: 'center',
        marginTop: 20,
        fontSize: 12,
        color: 'grey',
    }
});

const InvoicePDF = ({ payment }) => {
    return (
        <Document>
            <Page size="A4" style={styles.page}>

                {/* Watermark */}
                <Text style={styles.watermark}>PAID</Text>

             
                <View style={styles.logoContainer}>   {/* *** UPDATED *** */}
                    <Image src={logoimg} style={styles.logo} />
                    <Text style={styles.companyName}>SkillNova</Text>
                </View>

                <Text style={styles.heading}>Invoice</Text>

                {/* Info texts with spacing */}
                <Text style={styles.infoText}>Transaction ID: {payment.transactionId}</Text>
                <Text style={styles.infoText}>Paid by: {payment.email}</Text>
                <Text style={styles.infoText}>Teacher: {payment.classInfo?.email}</Text>
                <Text style={[styles.italic, styles.infoText]}>
                    Paid on: {new Date(payment.paidAt).toLocaleDateString()}
                </Text>

                {/* Table */}
                <View style={styles.table}>
                    <View style={styles.tableRow}>
                        <View style={styles.tableCol}><Text style={styles.tableCell}>Title</Text></View>
                        <View style={styles.tableCol}><Text style={styles.tableCell}>Category</Text></View>
                        <View style={styles.tableCol}><Text style={styles.tableCell}>Price</Text></View>
                    </View>
                    <View style={styles.tableRow}>
                        <View style={styles.tableCol}><Text style={styles.tableCell}>{payment.classInfo?.title}</Text></View>
                        <View style={styles.tableCol}><Text style={styles.tableCell}>{payment.classInfo?.category}</Text></View>
                        <View style={styles.tableCol}><Text style={styles.tableCell}>${payment.amount}</Text></View>
                    </View>
                </View>

                {/* Footer text */}
                <Text style={styles.footer}>Thanks for being with SkillNova</Text> {/* *** UPDATED *** */}

            </Page>
        </Document>
    );
};

export default InvoicePDF;
