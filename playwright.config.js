/// <reference types="node" />
const config = ({
  testDir:"./tests",
  timeout:40*1000,
  workers:1,
  expect:{
    timeout:30*1000
  },
  reporter:[
    ['html'],
    ['allure-playwright']
  ],
  use:{
    browserName:"chromium",
    headless:false,
    screenshot:'on',
    video:'on',
    trace:'on'

  }
})
module.exports=config