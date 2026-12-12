import {
  CircleHelp,
  Heart,
  LayoutDashboard,
  LayoutGrid,
  MapPin,
  Package,
  Settings,
  TicketPercent,
  UserRound,
} from 'lucide-react'

export const menuItems = [
  { label: 'Conta', icon: UserRound, description: 'Acesse seus dados pessoais, perfil e segurança da conta.' },
  { label: 'Categorias', icon: LayoutGrid, description: 'Explore os produtos por categoria.' },
  { label: 'Dashboard', icon: LayoutDashboard, description: 'Acompanhe um resumo da sua atividade na loja.' },
  { label: 'Meus pedidos', icon: Package, description: 'Consulte seus pedidos e acompanhe entregas.' },
  { label: 'Favoritos', icon: Heart, description: 'Veja os produtos que você salvou.' },
  { label: 'Cupons', icon: TicketPercent, description: 'Consulte seus cupons e ofertas disponíveis.' },
  { label: 'Endereços', icon: MapPin, description: 'Gerencie seus endereços de entrega.' },
  { label: 'Ajuda', icon: CircleHelp, description: 'Encontre suporte e respostas para suas dúvidas.' },
  { label: 'Configurações', icon: Settings, description: 'Personalize suas preferências.' },
]
