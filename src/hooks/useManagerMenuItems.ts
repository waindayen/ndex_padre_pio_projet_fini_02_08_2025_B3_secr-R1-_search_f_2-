import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { 
  LayoutDashboard, 
  QrCode,
  Wallet,
  Trophy,
  Send,
  Settings,
  Ticket,
  Printer,
  Users,
  Search,
  Percent,
  History,
  UserPlus,
  ClipboardList,
  BarChart,
  DollarSign,
  Clock
} from 'lucide-react';

export function useManagerMenuItems() {
  const { currentUser, userData } = useAuth();
  const [canAccessTicketAnalysis, setCanAccessTicketAnalysis] = useState(true);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkPermissions = async () => {
      if (!currentUser || userData?.role !== 'manageruser') {
        setLoading(false);
        return;
      }

      try {
        const userRef = doc(db, 'users', currentUser.uid);
        const userSnap = await getDoc(userRef);
        
        if (userSnap.exists()) {
          const userData = userSnap.data();
          // Si canAccessTicketAnalysis est explicitement false, désactiver l'accès
          setCanAccessTicketAnalysis(userData.canAccessTicketAnalysis !== false);
        }
      } catch (err) {
        console.error('Error checking ticket analysis permission:', err);
        // Par défaut, autoriser l'accès en cas d'erreur
        setCanAccessTicketAnalysis(true);
      } finally {
        setLoading(false);
      }
    };

    checkPermissions();
  }, [currentUser, userData]);

  const baseMenuItems = [
    {
      icon: LayoutDashboard,
      label: 'Dashboard',
      path: '/dashboard/manager'
    },
    {
      icon: Users,
      label: 'Utilisateurs',
      submenu: [
        {
          icon: Users,
          label: 'Gestion Utilisateurs',
          path: '/dashboard/manager/users'
        },
        {
          icon: UserPlus,
          label: 'Créer un Agent',
          path: '/dashboard/manager/users/create'
        },
        {
          icon: UserPlus,
          label: 'Créer un Staff',
          path: '/dashboard/manager/create-staff'
        },
        {
          icon: DollarSign,
          label: 'Permissions Paiement',
          path: '/dashboard/manager/staff-payment-permission'
        }
      ]
    },
    {
      icon: Trophy,
      label: 'Lotto',
      submenu: [
        {
          icon: Trophy,
          label: 'Gestion des Lottos',
          path: '/dashboard/manager/lotto-management'
        },
        {
          icon: Clock,
          label: 'Modèles Récurrents',
          path: '/dashboard/manager/lotto-templates'
        },
        {
          icon: Trophy,
          label: 'Gestion des Tirages',
          path: '/dashboard/manager/lotto-draws'
        },
        {
          icon: Trophy,
          label: 'Approbations',
          path: '/dashboard/manager/lotto-approvals'
        },
        {
          icon: ClipboardList,
          label: 'Historique Approbations',
          path: '/dashboard/manager/approval-history'
        },
        {
          icon: Search,
          label: 'Recherche Ticket',
          path: '/dashboard/manager/paid-ticket-search'
        },
        // Conditionnellement ajouter l'analyse des tickets
        ...(canAccessTicketAnalysis ? [{
          icon: BarChart,
          label: 'Analyse des Tickets',
          path: '/dashboard/manager/ticket-analysis'
        }] : [])
      ]
    },
    {
      icon: Wallet,
      label: 'Finances',
      submenu: [
        {
          icon: Wallet,
          label: 'Portefeuilles Agents',
          path: '/dashboard/manager/agent-wallets'
        },
        {
          icon: Wallet,
          label: 'Portefeuilles Staff',
          path: '/dashboard/manager/staff-wallets'
        },
        {
          icon: Percent,
          label: 'Conversions Agent',
          path: '/dashboard/manager/agent-commission-config'
        },
        {
          icon: History,
          label: 'Historique Crédits',
          path: '/dashboard/manager/credit-history'
        }
      ]
    },
    {
      icon: Settings,
      label: 'Paramètres',
      path: '/dashboard/manager/settings'
    }
  ];

  return { menuItems: baseMenuItems, loading };
}