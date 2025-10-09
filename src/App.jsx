import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Shuffle, ChevronRight, ChevronLeft, Eye, EyeOff } from 'lucide-react'
import { categories, questions } from './data/qaData'
import fsrLogo from './assets/fsr_logo.png'
import './App.css'

function App() {
  const [selectedCategory, setSelectedCategory] = useState(null)
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [showAnswer, setShowAnswer] = useState(false)
  const [filteredQuestions, setFilteredQuestions] = useState([])

  useEffect(() => {
    if (selectedCategory) {
      const filtered = questions.filter(q => q.category === selectedCategory)
      setFilteredQuestions(filtered)
      setCurrentQuestionIndex(0)
      setShowAnswer(false)
    }
  }, [selectedCategory])

  const handleCategorySelect = (categoryId) => {
    setSelectedCategory(categoryId)
  }

  const handleRandomQuestion = () => {
    const randomIndex = Math.floor(Math.random() * filteredQuestions.length)
    setCurrentQuestionIndex(randomIndex)
    setShowAnswer(false)
  }

  const handleNextQuestion = () => {
    if (currentQuestionIndex < filteredQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1)
      setShowAnswer(false)
    }
  }

  const handlePreviousQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1)
      setShowAnswer(false)
    }
  }

  const handleBackToCategories = () => {
    setSelectedCategory(null)
    setFilteredQuestions([])
    setCurrentQuestionIndex(0)
    setShowAnswer(false)
  }

  const currentQuestion = filteredQuestions[currentQuestionIndex]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50">
      {/* Header */}
      <header className="bg-blue-800 text-white shadow-lg">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <img src={fsrLogo} alt="FSR Services" className="h-16 w-auto" />
            </div>
            <div className="text-right">
              <h1 className="text-2xl font-bold">Q&A Practice Tool</h1>
              <p className="text-blue-200 text-sm">Preventative Roof Maintenance Program</p>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {!selectedCategory ? (
          /* Category Selection View */
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-gray-800 mb-3">
                Select a Question Category
              </h2>
              <p className="text-gray-600">
                Choose a category to practice answering questions from property management and REIT decision makers
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {categories.map((category) => (
                <Card
                  key={category.id}
                  className="cursor-pointer hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-2 hover:border-blue-500"
                  onClick={() => handleCategorySelect(category.id)}
                >
                  <CardHeader>
                    <CardTitle className="text-lg text-blue-800">
                      {category.name}
                    </CardTitle>
                    <CardDescription>
                      <Badge variant="secondary" className="mt-2">
                        {category.count} Questions
                      </Badge>
                    </CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>

            <div className="mt-8 text-center">
              <Button
                size="lg"
                className="bg-yellow-500 hover:bg-yellow-600 text-gray-900 font-bold"
                onClick={() => {
                  const randomCategory = categories[Math.floor(Math.random() * categories.length)]
                  handleCategorySelect(randomCategory.id)
                  setTimeout(() => handleRandomQuestion(), 100)
                }}
              >
                <Shuffle className="mr-2 h-5 w-5" />
                Start with Random Question
              </Button>
            </div>
          </div>
        ) : (
          /* Question View */
          <div className="max-w-4xl mx-auto">
            <div className="mb-6">
              <Button
                variant="outline"
                onClick={handleBackToCategories}
                className="mb-4"
              >
                <ChevronLeft className="mr-2 h-4 w-4" />
                Back to Categories
              </Button>

              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-2xl font-bold text-blue-800">
                    {categories.find(c => c.id === selectedCategory)?.name}
                  </h2>
                  <p className="text-gray-600 mt-1">
                    Question {currentQuestionIndex + 1} of {filteredQuestions.length}
                  </p>
                </div>
                <Badge variant="outline" className="text-lg px-4 py-2">
                  #{currentQuestion?.id}
                </Badge>
              </div>
            </div>

            <Card className="mb-6 border-2 border-blue-200">
              <CardHeader className="bg-blue-50">
                <CardTitle className="text-xl text-gray-800">Question</CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <p className="text-lg leading-relaxed text-gray-700">
                  {currentQuestion?.question}
                </p>
              </CardContent>
            </Card>

            <Card className="mb-6 border-2 border-yellow-200">
              <CardHeader className="bg-yellow-50 flex flex-row items-center justify-between">
                <CardTitle className="text-xl text-gray-800">
                  FSR Services Answer
                </CardTitle>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowAnswer(!showAnswer)}
                  className="ml-auto"
                >
                  {showAnswer ? (
                    <>
                      <EyeOff className="mr-2 h-4 w-4" />
                      Hide Answer
                    </>
                  ) : (
                    <>
                      <Eye className="mr-2 h-4 w-4" />
                      Show Answer
                    </>
                  )}
                </Button>
              </CardHeader>
              {showAnswer && (
                <CardContent className="pt-6">
                  <p className="text-base leading-relaxed text-gray-700 whitespace-pre-line">
                    {currentQuestion?.answer}
                  </p>
                </CardContent>
              )}
            </Card>

            <div className="flex gap-4 justify-between">
              <Button
                variant="outline"
                onClick={handlePreviousQuestion}
                disabled={currentQuestionIndex === 0}
                className="flex-1"
              >
                <ChevronLeft className="mr-2 h-4 w-4" />
                Previous
              </Button>

              <Button
                variant="outline"
                onClick={handleRandomQuestion}
                className="flex-1 bg-yellow-500 hover:bg-yellow-600 text-gray-900 border-yellow-500"
              >
                <Shuffle className="mr-2 h-4 w-4" />
                Random Question
              </Button>

              <Button
                onClick={handleNextQuestion}
                disabled={currentQuestionIndex === filteredQuestions.length - 1}
                className="flex-1 bg-blue-800 hover:bg-blue-900"
              >
                Next
                <ChevronRight className="ml-2 h-4 w-4" />
              </Button>
            </div>

            <div className="mt-6 text-center text-sm text-gray-500">
              <p>Practice answering the question before revealing the suggested answer</p>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-blue-800 text-white mt-16">
        <div className="container mx-auto px-4 py-6 text-center">
          <p className="text-blue-200">
            © 2025 FSR Services - 28 Years of Roofing Excellence
          </p>
          <p className="text-blue-300 text-sm mt-2">
            281-852-9555 | info@fsrservices.com
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App

