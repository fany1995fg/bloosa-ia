"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import {
  TrendingUp,
  Users,
  Heart,
  MessageCircle,
  Share2,
  Eye,
  Download,
  Calendar,
  Instagram,
  Facebook,
  Twitter,
  Linkedin,
  BarChart3,
  PieChart,
  Activity,
} from "lucide-react"

// Mock analytics data
const analyticsData = {
  overview: {
    totalReach: 125420,
    totalEngagement: 8934,
    totalFollowers: 15678,
    engagementRate: 7.1,
  },
  platforms: [
    {
      name: "Instagram",
      icon: Instagram,
      followers: 8500,
      reach: 45200,
      engagement: 3200,
      posts: 24,
      color: "from-purple-500 to-pink-500",
    },
    {
      name: "Facebook",
      icon: Facebook,
      followers: 4200,
      reach: 32100,
      engagement: 2100,
      posts: 18,
      color: "from-blue-600 to-blue-700",
    },
    {
      name: "LinkedIn",
      icon: Linkedin,
      followers: 2978,
      reach: 28120,
      engagement: 1890,
      posts: 12,
      color: "from-blue-700 to-blue-800",
    },
  ],
  topPosts: [
    {
      id: 1,
      title: "Tips para aumentar engagement",
      platform: "instagram",
      date: "2024-03-10",
      likes: 1250,
      comments: 89,
      shares: 45,
      reach: 8900,
    },
    {
      id: 2,
      title: "Estrategias de marketing digital",
      platform: "linkedin",
      date: "2024-03-08",
      likes: 890,
      comments: 67,
      shares: 123,
      reach: 12400,
    },
    {
      id: 3,
      title: "Behind the scenes",
      platform: "facebook",
      date: "2024-03-05",
      likes: 567,
      comments: 34,
      shares: 28,
      reach: 5600,
    },
  ],
}

const platformIcons = {
  instagram: Instagram,
  facebook: Facebook,
  twitter: Twitter,
  linkedin: Linkedin,
}

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Analytics</h1>
          <p className="text-gray-600 mt-1">Analiza el rendimiento de tus publicaciones y audiencia</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Calendar className="h-4 w-4 mr-2" />
            Últimos 30 días
          </Button>
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Exportar reporte
          </Button>
        </div>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Alcance total</p>
                <p className="text-2xl font-bold">{analyticsData.overview.totalReach.toLocaleString()}</p>
                <div className="flex items-center mt-1">
                  <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                  <span className="text-sm text-green-500">+12.5%</span>
                </div>
              </div>
              <Eye className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Engagement total</p>
                <p className="text-2xl font-bold">{analyticsData.overview.totalEngagement.toLocaleString()}</p>
                <div className="flex items-center mt-1">
                  <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                  <span className="text-sm text-green-500">+8.3%</span>
                </div>
              </div>
              <Heart className="h-8 w-8 text-red-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Seguidores</p>
                <p className="text-2xl font-bold">{analyticsData.overview.totalFollowers.toLocaleString()}</p>
                <div className="flex items-center mt-1">
                  <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                  <span className="text-sm text-green-500">+5.7%</span>
                </div>
              </div>
              <Users className="h-8 w-8 text-purple-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Tasa de engagement</p>
                <p className="text-2xl font-bold">{analyticsData.overview.engagementRate}%</p>
                <div className="flex items-center mt-1">
                  <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                  <span className="text-sm text-green-500">+2.1%</span>
                </div>
              </div>
              <Activity className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="platforms" className="space-y-6">
        <TabsList>
          <TabsTrigger value="platforms">Por plataforma</TabsTrigger>
          <TabsTrigger value="content">Contenido</TabsTrigger>
          <TabsTrigger value="audience">Audiencia</TabsTrigger>
          <TabsTrigger value="trends">Tendencias</TabsTrigger>
        </TabsList>

        <TabsContent value="platforms" className="space-y-6">
          {/* Platform Performance */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {analyticsData.platforms.map((platform) => {
              const PlatformIcon = platform.icon
              return (
                <Card key={platform.name}>
                  <CardHeader className="pb-3">
                    <CardTitle className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg bg-gradient-to-r ${platform.color}`}>
                        <PlatformIcon className="h-5 w-5 text-white" />
                      </div>
                      {platform.name}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-gray-600">Seguidores</p>
                        <p className="text-xl font-bold">{platform.followers.toLocaleString()}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Alcance</p>
                        <p className="text-xl font-bold">{platform.reach.toLocaleString()}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Engagement</p>
                        <p className="text-xl font-bold">{platform.engagement.toLocaleString()}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Publicaciones</p>
                        <p className="text-xl font-bold">{platform.posts}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </TabsContent>

        <TabsContent value="content" className="space-y-6">
          {/* Top Performing Posts */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5" />
                Publicaciones con mejor rendimiento
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {analyticsData.topPosts.map((post, index) => {
                  const PlatformIcon = platformIcons[post.platform as keyof typeof platformIcons]
                  return (
                    <div key={post.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-4">
                        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground text-sm font-bold">
                          {index + 1}
                        </div>
                        <div>
                          <h4 className="font-medium">{post.title}</h4>
                          <div className="flex items-center gap-2 mt-1">
                            <PlatformIcon className="h-4 w-4" />
                            <span className="text-sm text-gray-600">{post.date}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-6 text-sm">
                        <div className="flex items-center gap-1">
                          <Heart className="h-4 w-4 text-red-500" />
                          <span>{post.likes}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <MessageCircle className="h-4 w-4 text-blue-500" />
                          <span>{post.comments}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Share2 className="h-4 w-4 text-green-500" />
                          <span>{post.shares}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Eye className="h-4 w-4 text-purple-500" />
                          <span>{post.reach}</span>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="audience" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <PieChart className="h-5 w-5" />
                  Demografía de audiencia
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12 text-gray-500">
                  <PieChart className="h-16 w-16 mx-auto mb-4 opacity-50" />
                  <h3 className="text-lg font-medium mb-2">Análisis demográfico</h3>
                  <p>Los datos demográficos estarán disponibles próximamente</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="h-5 w-5" />
                  Actividad de audiencia
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12 text-gray-500">
                  <Activity className="h-16 w-16 mx-auto mb-4 opacity-50" />
                  <h3 className="text-lg font-medium mb-2">Horarios de actividad</h3>
                  <p>Los datos de actividad estarán disponibles próximamente</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="trends" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Tendencias y crecimiento
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-12 text-gray-500">
                <TrendingUp className="h-16 w-16 mx-auto mb-4 opacity-50" />
                <h3 className="text-lg font-medium mb-2">Análisis de tendencias</h3>
                <p>Los gráficos de tendencias estarán disponibles próximamente</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
