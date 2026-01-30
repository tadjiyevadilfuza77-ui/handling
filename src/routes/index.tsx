import {createFileRoute} from '@tanstack/react-router'
import { useState } from 'react'
import {
  Card,
  CardContent,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"


export const Route = createFileRoute('/')({
  component: App,
})

function App() {
   const [sum, setSum] = useState(0)

   function increment() {
    setSum(sum-1)
   }

      function dicrement() {
    setSum(sum+1)
   }


  return (
  <div className='flex gap-3 itemes-center my-10 mx-auto max-w-[1440px] min-h-screen flex items-center justify-center'>
  <Card className="w-[280px] rounded-4xl shadow-lg ">
      <CardContent className="p-4">
        <Badge className="bg-red-500 text-white rounded-full px-3 py-1">
          -20%
        </Badge>


        <img
          src="https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/MQD83"
          alt="AirPods Pro 2"
          className="w-full h-[180px] object-contain my-4"
        />

        <h3 className="text-lg font-semibold text-center">
          Apple AirPods Pro 2
        </h3>


        <div className="text-center my-2">
          <span className="text-xl font-bold">$199</span>
          <span className="text-muted-foreground line-through ml-2">
            $249
          </span>
        </div>


        <div className="flex items-center justify-between bg-muted rounded-xl px-4 py-2 mt-4">
          <Button
            variant="outline"
            size="icon"
            onClick={increment}
     
          >
            –
          </Button>

          <span className="text-xl font-semibold">{sum}</span>

          <Button
            variant="outline"
            size="icon"
            onClick={dicrement}
          
          >
            +
          </Button>
        </div>
      </CardContent>
    </Card>
  
  </div>
  )
}
