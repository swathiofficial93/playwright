const { devices } = require("@playwright/test")

const config = ({
  testDir:"./tests",
  //retries:1, // it is used for flaky tests execution
 // workers:2,//it is used to limit workers
  timeout:40*1000,
  expect:{
    timeout:30*1000
  },
  reporter:"html",
  projects:[
  {
  name:"safari",
  use:{
    browserName:"webkit",
    headless:true,
    screenshot:'only-on-failure',
    video:'on',
    trace:'on'
  }
},
{
  name:'chrome',
  use:{
    browserName:"chromium",
    headless:false,
    screenshot:'on',
    video:'on',
    trace:'on',
   // viewport:{width:720,height:720},
    ...devices['iPhone 11'],
    ignoreHttpsErrors:true, // to ignore ssl errors
    permissions:['geolocation'] //it allows the site to know our location
  }
}
]
})

module.exports=config