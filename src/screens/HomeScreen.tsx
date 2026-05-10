import React from 'react';
import {
    SafeAreaView,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

const HomeScreen = () => {

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <ScrollView showsVerticalScrollIndicator={false}>

        {/* HEADER */}
        <View style={styles.header}>

          <View style={styles.userSection}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>MV</Text>
            </View>

            <View>
              <Text style={styles.greeting}>
                ¡Hola, Jaider!
              </Text>

              <Text style={styles.subtitle}>
                Bienvenido de nuevo
              </Text>
            </View>
          </View>

          <View style={styles.notificationContainer}>
            <Text style={styles.notification}>🔔</Text>
            <Text style={styles.notification}>💬</Text>
          </View>

        </View>

        {/* MAIN CARD */}
        <View style={styles.mainCard}>

          <Text style={styles.accountTitle}>
            Cuenta Principal
          </Text>

          <Text style={styles.accountNumber}>
            •••• 1234
          </Text>

          <Text style={styles.balanceLabel}>
            Saldo disponible
          </Text>

          <Text style={styles.balance}>
            $25,680.50
          </Text>

          <Text style={styles.currentBalance}>
            Saldo actual: $26,150.75
          </Text>

          {/* ACTIONS */}
          <View style={styles.actionsRow}>

            <TouchableOpacity style={styles.actionButton}>
              <Text style={styles.actionIcon}>↓</Text>
              <Text style={styles.actionText}>Depositar</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionButton}>
              <Text style={styles.actionIcon}>⇄</Text>
              <Text style={styles.actionText}>Transferir</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionButton}>
              <Text style={styles.actionIcon}>🧾</Text>
              <Text style={styles.actionText}>Pagar</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionButton}>
              <Text style={styles.actionIcon}>•••</Text>
              <Text style={styles.actionText}>Más</Text>
            </TouchableOpacity>

          </View>

        </View>

        {/* QUICK ACTIONS */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>
            Acciones rápidas
          </Text>

          <Text style={styles.sectionLink}>
            Personalizar
          </Text>
        </View>

        <View style={styles.quickActions}>

          <View style={styles.quickCard}>
            <Text style={styles.quickIcon}>📱</Text>
            <Text style={styles.quickText}>
              Recargar celular
            </Text>
          </View>

          <View style={styles.quickCard}>
            <Text style={styles.quickIcon}>💎</Text>
            <Text style={styles.quickText}>
              Pagar servicios
            </Text>
          </View>

          <View style={styles.quickCard}>
            <Text style={styles.quickIcon}>💳</Text>
            <Text style={styles.quickText}>
              Tarjetas
            </Text>
          </View>

          <View style={styles.quickCard}>
            <Text style={styles.quickIcon}>📈</Text>
            <Text style={styles.quickText}>
              Inversiones
            </Text>
          </View>

        </View>

        {/* ACCOUNTS */}
        <Text style={styles.sectionTitle}>
          Mis cuentas
        </Text>

        <View style={styles.listCard}>

          <View style={styles.listItem}>
            <View>
              <Text style={styles.listTitle}>
                Cuenta de Ahorros
              </Text>

              <Text style={styles.listSubtitle}>
                •••• 5678
              </Text>
            </View>

            <Text style={styles.positiveAmount}>
              $ 8,430.20
            </Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.listItem}>
            <View>
              <Text style={styles.listTitle}>
                Cuenta Corriente
              </Text>

              <Text style={styles.listSubtitle}>
                •••• 9012
              </Text>
            </View>

            <Text style={styles.amount}>
              $ 15,250.35
            </Text>
          </View>

        </View>

        {/* MOVEMENTS */}
        <Text style={styles.sectionTitle}>
          Movimientos recientes
        </Text>

        <View style={styles.listCard}>

          <View style={styles.listItem}>
            <View>
              <Text style={styles.listTitle}>
                Supermercado La 14
              </Text>

              <Text style={styles.listSubtitle}>
                Compras
              </Text>
            </View>

            <Text style={styles.negativeAmount}>
              - $125.80
            </Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.listItem}>
            <View>
              <Text style={styles.listTitle}>
                Transferencia a Juan Pérez
              </Text>

              <Text style={styles.listSubtitle}>
                Transferencias
              </Text>
            </View>

            <Text style={styles.negativeAmount}>
              - $500.00
            </Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.listItem}>
            <View>
              <Text style={styles.listTitle}>
                Salario
              </Text>

              <Text style={styles.listSubtitle}>
                Ingreso
              </Text>
            </View>

            <Text style={styles.positiveAmount}>
              + $2,800.00
            </Text>
          </View>

        </View>

      </ScrollView>
    </SafeAreaView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F1F5F9',
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 25,
    paddingTop: 20,
    marginBottom: 25,
  },

  userSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#2563EB',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },

  avatarText: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
  },

  greeting: {
    fontSize: 28,
    fontWeight: '700',
    color: '#0F172A',
  },

  subtitle: {
    fontSize: 16,
    color: '#64748B',
    marginTop: 4,
  },

  notificationContainer: {
    flexDirection: 'row',
  },

  notification: {
    fontSize: 24,
    marginLeft: 15,
  },

  mainCard: {
    marginHorizontal: 25,
    backgroundColor: '#1D4ED8',
    borderRadius: 30,
    padding: 25,
    marginBottom: 30,
  },

  accountTitle: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '700',
  },

  accountNumber: {
    color: '#E2E8F0',
    fontSize: 18,
    marginTop: 10,
  },

  balanceLabel: {
    color: '#E2E8F0',
    fontSize: 18,
    marginTop: 30,
  },

  balance: {
    color: '#FFFFFF',
    fontSize: 46,
    fontWeight: 'bold',
    marginTop: 10,
  },

  currentBalance: {
    color: '#CBD5E1',
    fontSize: 16,
    marginTop: 12,
  },

  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 35,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.2)',
    paddingTop: 25,
  },

  actionButton: {
    alignItems: 'center',
  },

  actionIcon: {
    fontSize: 24,
    color: '#FFFFFF',
  },

  actionText: {
    color: '#FFFFFF',
    marginTop: 10,
    fontSize: 14,
  },

  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 25,
    marginBottom: 18,
  },

  sectionTitle: {
    fontSize: 26,
    fontWeight: '700',
    color: '#0F172A',
    paddingHorizontal: 25,
    marginBottom: 20,
  },

  sectionLink: {
    color: '#2563EB',
    fontSize: 16,
    fontWeight: '600',
  },

  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginBottom: 35,
  },

  quickCard: {
    backgroundColor: '#FFFFFF',
    width: 80,
    borderRadius: 20,
    paddingVertical: 20,
    alignItems: 'center',
  },

  quickIcon: {
    fontSize: 28,
    marginBottom: 12,
  },

  quickText: {
    fontSize: 12,
    textAlign: 'center',
    color: '#0F172A',
    fontWeight: '600',
  },

  listCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 25,
    borderRadius: 24,
    marginBottom: 30,
    overflow: 'hidden',
  },

  listItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 22,
  },

  listTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#0F172A',
  },

  listSubtitle: {
    fontSize: 16,
    color: '#64748B',
    marginTop: 5,
  },

  positiveAmount: {
    color: '#16A34A',
    fontSize: 22,
    fontWeight: '700',
  },

  negativeAmount: {
    color: '#DC2626',
    fontSize: 22,
    fontWeight: '700',
  },

  amount: {
    color: '#0F172A',
    fontSize: 22,
    fontWeight: '700',
  },

  divider: {
    height: 1,
    backgroundColor: '#E2E8F0',
  },

});