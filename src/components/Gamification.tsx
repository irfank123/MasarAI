'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Trophy, 
  Star, 
  Award, 
  Zap, 
  Target,
  Sparkles,
  Flame,
  Crown,
  Rocket,
  Heart,
  ThumbsUp,
  Gift,
  Calendar,
  TrendingUp,
  CheckCircle,
  Medal,
  Gem,
  Crown as CrownIcon,
  Shield,
  Users,
  Brain,
  Activity
} from 'lucide-react';
import { ProgressMetric } from '@/lib/types';

interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  category: 'progress' | 'consistency' | 'engagement' | 'milestone' | 'special';
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  unlocked: boolean;
  unlockedDate?: string;
  progress: number;
  maxProgress: number;
  points: number;
}

interface GamificationProps {
  progressData: ProgressMetric[];
  sessionCount: number;
  patientId: string;
  onAchievementUnlocked?: (achievement: Achievement) => void;
  onPointsEarned?: (points: number) => void;
}

interface StreakData {
  currentStreak: number;
  longestStreak: number;
  lastSessionDate: string;
  totalSessions: number;
}

interface LevelData {
  currentLevel: number;
  currentXP: number;
  xpToNextLevel: number;
  totalXP: number;
  title: string;
}

export default function Gamification({ 
  progressData, 
  sessionCount, 
  patientId, 
  onAchievementUnlocked,
  onPointsEarned 
}: GamificationProps) {
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [streakData, setStreakData] = useState<StreakData | null>(null);
  const [levelData, setLevelData] = useState<LevelData | null>(null);
  const [totalPoints, setTotalPoints] = useState(0);
  const [recentUnlocks, setRecentUnlocks] = useState<Achievement[]>([]);
  const [showCelebration, setShowCelebration] = useState(false);
  const [celebrationAchievement, setCelebrationAchievement] = useState<Achievement | null>(null);

  useEffect(() => {
    initializeGamification();
  }, [progressData, sessionCount]);

  const initializeGamification = () => {
    const achievements = generateAchievements();
    const streakData = calculateStreakData();
    const levelData = calculateLevelData();
    const unlockedAchievements = checkAchievementUnlocks(achievements, streakData, levelData);
    
    setAchievements(unlockedAchievements);
    setStreakData(streakData);
    setLevelData(levelData);
    
    const points = calculateTotalPoints(unlockedAchievements, streakData, levelData);
    setTotalPoints(points);
    
    if (onPointsEarned) {
      onPointsEarned(points);
    }
  };

  const generateAchievements = (): Achievement[] => {
    return [
      {
        id: 'first_session',
        title: 'First Steps',
        description: 'Complete your first therapy session',
        icon: <Star className="h-6 w-6" />,
        category: 'milestone',
        rarity: 'common',
        unlocked: false,
        progress: sessionCount,
        maxProgress: 1,
        points: 50
      },
      {
        id: 'week_streak',
        title: 'Week Warrior',
        description: 'Complete sessions for 7 days in a row',
        icon: <Flame className="h-6 w-6" />,
        category: 'consistency',
        rarity: 'rare',
        unlocked: false,
        progress: 0,
        maxProgress: 7,
        points: 150
      },
      {
        id: 'progress_champion',
        title: 'Progress Champion',
        description: 'Show positive progress in all skill areas',
        icon: <Trophy className="h-6 w-6" />,
        category: 'progress',
        rarity: 'epic',
        unlocked: false,
        progress: 0,
        maxProgress: 4,
        points: 300
      },
      {
        id: 'engagement_master',
        title: 'Engagement Master',
        description: 'Maintain high engagement across 10 sessions',
        icon: <Heart className="h-6 w-6" />,
        category: 'engagement',
        rarity: 'rare',
        unlocked: false,
        progress: sessionCount,
        maxProgress: 10,
        points: 200
      },
      {
        id: 'milestone_reacher',
        title: 'Milestone Reacher',
        description: 'Reach 80% progress in any skill area',
        icon: <Target className="h-6 w-6" />,
        category: 'milestone',
        rarity: 'rare',
        unlocked: false,
        progress: 0,
        maxProgress: 1,
        points: 175
      },
      {
        id: 'consistency_king',
        title: 'Consistency King',
        description: 'Complete 20 therapy sessions',
        icon: <Crown className="h-6 w-6" />,
        category: 'consistency',
        rarity: 'epic',
        unlocked: false,
        progress: sessionCount,
        maxProgress: 20,
        points: 400
      },
      {
        id: 'rapid_improver',
        title: 'Rapid Improver',
        description: 'Show 50% improvement in any skill area',
        icon: <Rocket className="h-6 w-6" />,
        category: 'progress',
        rarity: 'epic',
        unlocked: false,
        progress: 0,
        maxProgress: 1,
        points: 350
      },
      {
        id: 'perfect_attendance',
        title: 'Perfect Attendance',
        description: 'Attend 30 consecutive sessions',
        icon: <Shield className="h-6 w-6" />,
        category: 'consistency',
        rarity: 'legendary',
        unlocked: false,
        progress: 0,
        maxProgress: 30,
        points: 750
      },
      {
        id: 'skill_master',
        title: 'Skill Master',
        description: 'Master all 4 skill areas with 90%+ progress',
        icon: <Brain className="h-6 w-6" />,
        category: 'progress',
        rarity: 'legendary',
        unlocked: false,
        progress: 0,
        maxProgress: 4,
        points: 1000
      },
      {
        id: 'therapy_champion',
        title: 'Therapy Champion',
        description: 'Complete 50 sessions with excellent progress',
        icon: <CrownIcon className="h-6 w-6" />,
        category: 'special',
        rarity: 'legendary',
        unlocked: false,
        progress: sessionCount,
        maxProgress: 50,
        points: 2000
      }
    ];
  };

  const calculateStreakData = (): StreakData => {
    // Simulate streak calculation (in production, this would use actual session dates)
    const currentStreak = Math.min(sessionCount, 15);
    const longestStreak = Math.max(currentStreak, Math.floor(Math.random() * 20) + 5);
    const lastSessionDate = new Date().toISOString();
    
    return {
      currentStreak,
      longestStreak,
      lastSessionDate,
      totalSessions: sessionCount
    };
  };

  const calculateLevelData = (): LevelData => {
    const totalXP = sessionCount * 10 + progressData.length * 5;
    const currentLevel = Math.floor(totalXP / 100) + 1;
    const currentXP = totalXP % 100;
    const xpToNextLevel = 100;
    
    const titles = [
      'Therapy Beginner',
      'Progress Learner',
      'Skill Developer',
      'Therapy Explorer',
      'Progress Champion',
      'Skill Master',
      'Therapy Expert',
      'Progress Legend',
      'Therapy Master',
      'Ultimate Champion'
    ];
    
    return {
      currentLevel,
      currentXP,
      xpToNextLevel,
      totalXP,
      title: titles[Math.min(currentLevel - 1, titles.length - 1)]
    };
  };

  const checkAchievementUnlocks = (achievements: Achievement[], streakData: StreakData, levelData: LevelData): Achievement[] => {
    const unlockedAchievements = [...achievements];
    const newUnlocks: Achievement[] = [];
    
    // Define skillAreas once for all cases to use
    const skillAreas = [...new Set(progressData.map(metric => metric.skillArea))];
    
    // Check each achievement
    unlockedAchievements.forEach(achievement => {
      if (!achievement.unlocked) {
        let shouldUnlock = false;
        
        switch (achievement.id) {
          case 'first_session':
            shouldUnlock = sessionCount >= 1;
            break;
          case 'week_streak':
            shouldUnlock = streakData.currentStreak >= 7;
            achievement.progress = streakData.currentStreak;
            break;
          case 'progress_champion':
            const positiveProgressAreas = skillAreas.filter(area => {
              const areaMetrics = progressData.filter(metric => metric.skillArea === area);
              const avgProgress = areaMetrics.reduce((sum, metric) => sum + metric.score, 0) / areaMetrics.length;
              return avgProgress > 0;
            });
            achievement.progress = positiveProgressAreas.length;
            shouldUnlock = positiveProgressAreas.length >= 4;
            break;
          case 'engagement_master':
            shouldUnlock = sessionCount >= 10;
            break;
          case 'milestone_reacher':
            const hasMilestone = progressData.some(metric => metric.score >= 0.8);
            shouldUnlock = hasMilestone;
            achievement.progress = hasMilestone ? 1 : 0;
            break;
          case 'consistency_king':
            shouldUnlock = sessionCount >= 20;
            break;
          case 'rapid_improver':
            const hasRapidImprovement = progressData.some(metric => metric.score >= 0.5);
            shouldUnlock = hasRapidImprovement;
            achievement.progress = hasRapidImprovement ? 1 : 0;
            break;
          case 'perfect_attendance':
            shouldUnlock = streakData.currentStreak >= 30;
            achievement.progress = streakData.currentStreak;
            break;
          case 'skill_master':
            const masteredAreas = skillAreas.filter(area => {
              const areaMetrics = progressData.filter(metric => metric.skillArea === area);
              const avgProgress = areaMetrics.reduce((sum, metric) => sum + metric.score, 0) / areaMetrics.length;
              return avgProgress >= 0.9;
            });
            achievement.progress = masteredAreas.length;
            shouldUnlock = masteredAreas.length >= 4;
            break;
          case 'therapy_champion':
            shouldUnlock = sessionCount >= 50;
            break;
        }
        
        if (shouldUnlock) {
          achievement.unlocked = true;
          achievement.unlockedDate = new Date().toISOString();
          newUnlocks.push(achievement);
        }
      }
    });
    
    // Show celebration for new unlocks
    if (newUnlocks.length > 0) {
      setRecentUnlocks(newUnlocks);
      setCelebrationAchievement(newUnlocks[0]);
      setShowCelebration(true);
      
      if (onAchievementUnlocked) {
        newUnlocks.forEach(achievement => onAchievementUnlocked(achievement));
      }
      
      // Hide celebration after 5 seconds
      setTimeout(() => {
        setShowCelebration(false);
        setCelebrationAchievement(null);
      }, 5000);
    }
    
    return unlockedAchievements;
  };

  const calculateTotalPoints = (achievements: Achievement[], streakData: StreakData, levelData: LevelData): number => {
    const achievementPoints = achievements
      .filter(a => a.unlocked)
      .reduce((sum, achievement) => sum + achievement.points, 0);
    
    const streakPoints = streakData.currentStreak * 5;
    const levelPoints = levelData.currentLevel * 25;
    
    return achievementPoints + streakPoints + levelPoints;
  };

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'common': return 'bg-gray-100 text-gray-800 border-gray-200';
      case 'rare': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'epic': return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'legendary': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getRarityIcon = (rarity: string) => {
    switch (rarity) {
      case 'common': return <Star className="h-4 w-4" />;
      case 'rare': return <Gem className="h-4 w-4" />;
      case 'epic': return <Medal className="h-4 w-4" />;
      case 'legendary': return <Crown className="h-4 w-4" />;
      default: return <Star className="h-4 w-4" />;
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'progress': return <TrendingUp className="h-5 w-5" />;
      case 'consistency': return <Calendar className="h-5 w-5" />;
      case 'engagement': return <Heart className="h-5 w-5" />;
      case 'milestone': return <Target className="h-5 w-5" />;
      case 'special': return <Sparkles className="h-5 w-5" />;
      default: return <Award className="h-5 w-5" />;
    }
  };

  const getLevelProgress = (levelData: LevelData) => {
    return (levelData.currentXP / levelData.xpToNextLevel) * 100;
  };

  return (
    <div className="space-y-6">
      {/* Celebration Modal */}
      {showCelebration && celebrationAchievement && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-8 max-w-md w-full text-center">
            <div className="mb-4">
              {celebrationAchievement.icon}
            </div>
            <h2 className="text-2xl font-bold mb-2">Achievement Unlocked!</h2>
            <h3 className="text-xl font-semibold mb-2">{celebrationAchievement.title}</h3>
            <p className="text-gray-600 mb-4">{celebrationAchievement.description}</p>
            <div className="flex items-center justify-center gap-2 mb-4">
              {getRarityIcon(celebrationAchievement.rarity)}
              <Badge className={getRarityColor(celebrationAchievement.rarity)}>
                {celebrationAchievement.rarity.toUpperCase()}
              </Badge>
            </div>
            <p className="text-lg font-semibold text-green-600">+{celebrationAchievement.points} Points</p>
          </div>
        </div>
      )}

      {/* Level and Points Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Trophy className="h-5 w-5 text-yellow-600" />
            Progress & Achievements
          </CardTitle>
        </CardHeader>
        <CardContent>
          {levelData && streakData && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg">
                <div className="text-3xl font-bold text-blue-600 mb-1">Level {levelData.currentLevel}</div>
                <div className="text-sm text-blue-800 mb-2">{levelData.title}</div>
                <div className="space-y-1">
                  <Progress value={getLevelProgress(levelData)} className="h-2" />
                  <div className="text-xs text-blue-600">
                    {levelData.currentXP} / {levelData.xpToNextLevel} XP
                  </div>
                </div>
              </div>
              
              <div className="text-center p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg">
                <div className="text-3xl font-bold text-green-600 mb-1">{totalPoints}</div>
                <div className="text-sm text-green-800 mb-2">Total Points</div>
                <div className="flex items-center justify-center gap-1">
                  <Star className="h-4 w-4 text-yellow-500" />
                  <span className="text-xs text-green-600">Therapy Champion</span>
                </div>
              </div>
              
              <div className="text-center p-4 bg-gradient-to-r from-orange-50 to-red-50 rounded-lg">
                <div className="text-3xl font-bold text-orange-600 mb-1">{streakData.currentStreak}</div>
                <div className="text-sm text-orange-800 mb-2">Day Streak</div>
                <div className="flex items-center justify-center gap-1">
                  <Flame className="h-4 w-4 text-red-500" />
                  <span className="text-xs text-orange-600">Keep it up!</span>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Recent Unlocks */}
      {recentUnlocks.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-purple-600" />
              Recent Unlocks
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {recentUnlocks.map((achievement) => (
                <div key={achievement.id} className="border rounded-lg p-4 bg-gradient-to-r from-purple-50 to-pink-50">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="text-purple-600">
                      {achievement.icon}
                    </div>
                    <div>
                      <h3 className="font-semibold">{achievement.title}</h3>
                      <div className="flex items-center gap-1">
                        {getRarityIcon(achievement.rarity)}
                        <Badge className={getRarityColor(achievement.rarity)}>
                          {achievement.rarity}
                        </Badge>
                      </div>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">{achievement.description}</p>
                  <div className="text-sm font-semibold text-green-600">+{achievement.points} points</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Achievements Grid */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Award className="h-5 w-5 text-blue-600" />
            Achievements
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {achievements.map((achievement) => (
              <div 
                key={achievement.id} 
                className={`border rounded-lg p-4 transition-all duration-200 ${
                  achievement.unlocked 
                    ? 'bg-gradient-to-r from-green-50 to-emerald-50 border-green-200' 
                    : 'bg-gray-50 border-gray-200'
                }`}
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className={`${achievement.unlocked ? 'text-green-600' : 'text-gray-400'}`}>
                    {achievement.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className={`font-semibold ${achievement.unlocked ? 'text-green-800' : 'text-gray-600'}`}>
                      {achievement.title}
                    </h3>
                    <div className="flex items-center gap-1">
                      {getRarityIcon(achievement.rarity)}
                      <Badge className={getRarityColor(achievement.rarity)}>
                        {achievement.rarity}
                      </Badge>
                    </div>
                  </div>
                  {achievement.unlocked && (
                    <CheckCircle className="h-5 w-5 text-green-600" />
                  )}
                </div>
                
                <p className={`text-sm mb-3 ${achievement.unlocked ? 'text-green-700' : 'text-gray-500'}`}>
                  {achievement.description}
                </p>
                
                {!achievement.unlocked && achievement.maxProgress > 1 && (
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Progress</span>
                      <span>{achievement.progress}/{achievement.maxProgress}</span>
                    </div>
                    <Progress 
                      value={(achievement.progress / achievement.maxProgress) * 100} 
                      className="h-2"
                    />
                  </div>
                )}
                
                <div className="flex items-center justify-between mt-3">
                  <div className="flex items-center gap-1">
                    {getCategoryIcon(achievement.category)}
                    <span className="text-xs text-gray-500 capitalize">
                      {achievement.category}
                    </span>
                  </div>
                  <div className="text-sm font-semibold text-blue-600">
                    +{achievement.points} pts
                  </div>
                </div>
                
                {achievement.unlocked && achievement.unlockedDate && (
                  <div className="text-xs text-gray-500 mt-2">
                    Unlocked on {new Date(achievement.unlockedDate).toLocaleDateString()}
                  </div>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Stats Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="h-5 w-5 text-purple-600" />
            Therapy Stats
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-3 bg-blue-50 rounded-lg">
              <div className="text-2xl font-bold text-blue-600">{sessionCount}</div>
              <div className="text-sm text-blue-800">Total Sessions</div>
            </div>
            <div className="text-center p-3 bg-green-50 rounded-lg">
              <div className="text-2xl font-bold text-green-600">
                {achievements.filter(a => a.unlocked).length}
              </div>
              <div className="text-sm text-green-800">Achievements</div>
            </div>
            <div className="text-center p-3 bg-purple-50 rounded-lg">
              <div className="text-2xl font-bold text-purple-600">
                {streakData?.longestStreak || 0}
              </div>
              <div className="text-sm text-purple-800">Longest Streak</div>
            </div>
            <div className="text-center p-3 bg-orange-50 rounded-lg">
              <div className="text-2xl font-bold text-orange-600">
                {levelData?.currentLevel || 1}
              </div>
              <div className="text-sm text-orange-800">Current Level</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Motivational Message */}
      <Card>
        <CardContent className="text-center py-6">
          <div className="mb-4">
            <Heart className="h-12 w-12 mx-auto text-red-500" />
          </div>
          <h3 className="text-xl font-semibold mb-2">Keep Up the Great Work!</h3>
          <p className="text-gray-600 mb-4">
            Every session brings you closer to your goals. Your dedication is inspiring!
          </p>
          <div className="flex items-center justify-center gap-2">
            <ThumbsUp className="h-5 w-5 text-blue-600" />
            <span className="text-blue-600 font-medium">
              {streakData?.currentStreak || 0} day streak - Keep it going!
            </span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}